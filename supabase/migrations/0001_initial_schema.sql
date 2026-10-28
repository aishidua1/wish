-- =============================================================================
-- Wishlist · initial schema (Supabase / Postgres)
--
-- Core idea: items live in ONE master list per owner. An occasion is a shared
-- *view* of some of those items (via occasion_items), not a separate list.
--
-- Privacy rules this file enforces in the database, not the UI:
--   1. The master list is private to its owner.
--   2. Anonymous givers never touch tables directly. They go through
--      SECURITY DEFINER functions that take the unguessable share slug.
--   3. Surprise mode: the owner cannot SELECT claims for an occasion while its
--      surprise_mode is on. Claims never trigger anything on the owner's side.
--   4. Two givers claiming the last unit at once: only one succeeds
--      (row lock in claim_item).
--
-- v1 will add occasion_members (co-owners); policies are written around
-- is_occasion_owner() so that is the one place to extend.
-- =============================================================================

create extension if not exists pgcrypto with schema extensions;

-- -----------------------------------------------------------------------------
-- Enums
-- -----------------------------------------------------------------------------
create type public.item_priority as enum ('must_have', 'would_love', 'nice_to_have');
create type public.item_status   as enum ('active', 'received');
create type public.occasion_type as enum ('birthday', 'holiday', 'wedding', 'baby', 'graduation', 'other');
create type public.occasion_mode as enum ('items', 'hints', 'both');  -- F21
create type public.hint_kind     as enum ('interest', 'size', 'brand', 'color', 'theme', 'link');
create type public.claim_status  as enum ('claimed', 'purchased');

-- -----------------------------------------------------------------------------
-- Helpers
-- -----------------------------------------------------------------------------

-- 22-char URL-safe random slug (128 bits). Unguessable, not sequential.
create or replace function public.generate_share_slug()
returns text
language sql
volatile
set search_path = ''
as $$
  select translate(rtrim(encode(extensions.gen_random_bytes(16), 'base64'), '='), '+/', '-_');
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- profiles: one per signed-in user
-- -----------------------------------------------------------------------------
create table public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  display_name  text not null default '' check (char_length(display_name) <= 80),
  avatar_url    text,
  onboarded_at  timestamptz,           -- F22: null until the walkthrough is finished/skipped
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- Create a profile automatically on sign-up (magic link or Google).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1), ''),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- -----------------------------------------------------------------------------
-- items: the master list
-- -----------------------------------------------------------------------------
create table public.items (
  id           uuid primary key default gen_random_uuid(),
  owner_id     uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  name         text not null check (char_length(name) between 1 and 200),
  url          text check (url ~* '^https?://'),
  price        numeric(12, 2) check (price >= 0),
  currency     char(3) not null default 'USD',
  notes        text check (char_length(notes) <= 2000),
  image_url    text,
  priority     public.item_priority not null default 'would_love',
  quantity     int not null default 1 check (quantity between 1 and 999),
  position     double precision not null default 0,  -- float so drag-reorder can insert between neighbors
  status       public.item_status not null default 'active',
  received_at  timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  check ((status = 'received') = (received_at is not null))
);

create index items_owner_list_idx on public.items (owner_id, status, position);

create trigger items_updated_at before update on public.items
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- occasions: a named event with one share link
-- -----------------------------------------------------------------------------
create table public.occasions (
  id             uuid primary key default gen_random_uuid(),
  owner_id       uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  name           text not null check (char_length(name) between 1 and 120),
  type           public.occasion_type not null default 'other',
  event_date     date,
  message        text check (char_length(message) <= 1000),
  mode           public.occasion_mode not null default 'items',
  share_slug     text not null unique default public.generate_share_slug()
                 check (char_length(share_slug) >= 22),
  share_enabled  boolean not null default true,   -- false = link revoked
  surprise_mode  boolean not null default true,   -- F9: on by default for every type
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index occasions_owner_idx on public.occasions (owner_id, event_date);

create trigger occasions_updated_at before update on public.occasions
  for each row execute function public.set_updated_at();

-- Ownership check used by every policy below. v1: also return true for
-- co-owners in occasion_members.
create or replace function public.is_occasion_owner(p_occasion_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.occasions o
    where o.id = p_occasion_id and o.owner_id = auth.uid()
  );
$$;

-- -----------------------------------------------------------------------------
-- occasion_items: which master-list items an occasion shows
-- -----------------------------------------------------------------------------
create table public.occasion_items (
  occasion_id  uuid not null references public.occasions (id) on delete cascade,
  item_id      uuid not null references public.items (id) on delete cascade,
  position     double precision not null default 0,
  primary key (occasion_id, item_id)
);

create index occasion_items_item_idx on public.occasion_items (item_id);

-- -----------------------------------------------------------------------------
-- hints: inspiration mode (F21)
-- -----------------------------------------------------------------------------
create table public.hints (
  id           uuid primary key default gen_random_uuid(),
  occasion_id  uuid not null references public.occasions (id) on delete cascade,
  kind         public.hint_kind not null,
  text         text not null check (char_length(text) between 1 and 500),
  link         text check (link ~* '^https?://'),
  image_url    text,
  position     double precision not null default 0,
  created_at   timestamptz not null default now()
);

create index hints_occasion_idx on public.hints (occasion_id, position);

-- -----------------------------------------------------------------------------
-- claims: a giver saying "I'll get this"
--
-- A claim is on an ITEM (so it shows on every occasion that includes that
-- item) but remembers which occasion it came through. Exactly one of item_id /
-- hint_id is set: hint claims are the "I'm getting…" notes in inspiration mode.
-- -----------------------------------------------------------------------------
create table public.claims (
  id           uuid primary key default gen_random_uuid(),
  occasion_id  uuid not null references public.occasions (id) on delete cascade,
  item_id      uuid references public.items (id) on delete cascade,
  hint_id      uuid references public.hints (id) on delete cascade,
  giver_name   text not null check (char_length(giver_name) between 1 and 80),
  giver_token  text not null check (char_length(giver_token) >= 22),  -- anonymous browser token
  giver_email  text,                                                   -- optional, only for reminders (v1)
  note         text check (char_length(note) <= 500),                  -- e.g. what they're getting for a hint
  quantity     int not null default 1 check (quantity >= 1),
  status       public.claim_status not null default 'claimed',
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  check (num_nonnulls(item_id, hint_id) = 1)
);

create index claims_item_idx on public.claims (item_id);
create index claims_hint_idx on public.claims (hint_id);
create index claims_token_idx on public.claims (giver_token);

create trigger claims_updated_at before update on public.claims
  for each row execute function public.set_updated_at();

-- =============================================================================
-- Row-level security
-- =============================================================================
alter table public.profiles       enable row level security;
alter table public.items          enable row level security;
alter table public.occasions      enable row level security;
alter table public.occasion_items enable row level security;
alter table public.hints          enable row level security;
alter table public.claims         enable row level security;

-- profiles: you see and edit only your own.
create policy "own profile: select" on public.profiles for select to authenticated using (id = auth.uid());
create policy "own profile: update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- items: private master list.
create policy "own items: all" on public.items for all to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

-- occasions
create policy "own occasions: all" on public.occasions for all to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

-- occasion_items: owner of the occasion, and the item must be theirs too.
create policy "own occasion_items: all" on public.occasion_items for all to authenticated
  using (public.is_occasion_owner(occasion_id))
  with check (
    public.is_occasion_owner(occasion_id)
    and exists (select 1 from public.items i where i.id = item_id and i.owner_id = auth.uid())
  );

-- hints
create policy "own hints: all" on public.hints for all to authenticated
  using (public.is_occasion_owner(occasion_id)) with check (public.is_occasion_owner(occasion_id));

-- claims: SURPRISE MODE.
-- No insert/update/delete policies at all: writes only happen through the
-- giver functions below. The owner may read a claim only if it was made
-- through an occasion they own whose surprise mode is OFF. A claim made via a
-- surprise-mode occasion stays hidden even if the same item is in another
-- occasion where surprise is off.
create policy "owner reads claims only when surprise is off" on public.claims for select to authenticated
  using (
    exists (
      select 1 from public.occasions o
      where o.id = claims.occasion_id
        and o.owner_id = auth.uid()
        and o.surprise_mode = false
    )
  );

-- Anonymous visitors get no table access at all.
revoke all on public.profiles, public.items, public.occasions,
              public.occasion_items, public.hints, public.claims from anon;

-- =============================================================================
-- Giver API (anonymous). Everything is keyed by the share slug.
-- =============================================================================

-- Resolve a live share slug to its occasion id, or null if missing/revoked.
create or replace function public.occasion_id_for_slug(p_slug text)
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select id from public.occasions where share_slug = p_slug and share_enabled;
$$;
revoke execute on function public.occasion_id_for_slug(text) from public, anon, authenticated;

-- The whole public share page in one call (F7). Returns null for a bad slug.
-- `claimed_quantity` counts claims from EVERY occasion, so a gift claimed for
-- the birthday also shows as taken on the holiday list. Giver names are
-- returned only for claims belonging to the caller's own token.
create or replace function public.get_shared_occasion(p_slug text, p_giver_token text default null)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_occasion_id uuid := public.occasion_id_for_slug(p_slug);
begin
  if v_occasion_id is null then
    return null;
  end if;

  return (
    select jsonb_build_object(
      'occasion', jsonb_build_object(
        'name', o.name, 'type', o.type, 'event_date', o.event_date,
        'message', o.message, 'mode', o.mode,
        'owner_name', p.display_name
      ),
      'items', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', i.id, 'name', i.name, 'url', i.url, 'price', i.price,
          'currency', i.currency, 'notes', i.notes, 'image_url', i.image_url,
          'priority', i.priority, 'quantity', i.quantity,
          'claimed_quantity', (select coalesce(sum(c.quantity), 0) from public.claims c where c.item_id = i.id),
          'my_claim', (select jsonb_build_object('id', c.id, 'quantity', c.quantity, 'status', c.status)
                       from public.claims c
                       where c.item_id = i.id and c.giver_token = p_giver_token limit 1)
        ) order by
          case i.priority when 'must_have' then 0 when 'would_love' then 1 else 2 end,
          oi.position)
        from public.occasion_items oi
        join public.items i on i.id = oi.item_id
        where oi.occasion_id = o.id and i.status = 'active'
      ), '[]'::jsonb),
      'hints', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', h.id, 'kind', h.kind, 'text', h.text, 'link', h.link, 'image_url', h.image_url,
          'taken_notes', (select coalesce(jsonb_agg(c.note), '[]'::jsonb) from public.claims c
                          where c.hint_id = h.id and c.note is not null)
        ) order by h.position)
        from public.hints h where h.occasion_id = o.id
      ), '[]'::jsonb)
    )
    from public.occasions o
    join public.profiles p on p.id = o.owner_id
    where o.id = v_occasion_id
  );
end;
$$;

-- Claim an item (F8). Locks the item row so concurrent claims on the last
-- unit cannot both succeed. Returns the claim id.
create or replace function public.claim_item(
  p_slug text, p_item_id uuid, p_giver_name text, p_giver_token text, p_quantity int default 1
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_occasion_id uuid := public.occasion_id_for_slug(p_slug);
  v_quantity    int;
  v_claimed     int;
  v_claim_id    uuid;
begin
  if v_occasion_id is null then
    raise exception 'share link not found' using errcode = 'P0002';
  end if;

  select i.quantity into v_quantity
  from public.items i
  join public.occasion_items oi on oi.item_id = i.id and oi.occasion_id = v_occasion_id
  where i.id = p_item_id and i.status = 'active'
  for update of i;

  if v_quantity is null then
    raise exception 'item not on this list' using errcode = 'P0002';
  end if;

  select coalesce(sum(quantity), 0) into v_claimed from public.claims where item_id = p_item_id;

  if v_claimed + p_quantity > v_quantity then
    raise exception 'already claimed' using errcode = 'P0001';
  end if;

  insert into public.claims (occasion_id, item_id, giver_name, giver_token, quantity)
  values (v_occasion_id, p_item_id, trim(p_giver_name), p_giver_token, p_quantity)
  returning id into v_claim_id;

  return v_claim_id;
end;
$$;

-- Note what you're getting from a hint (F21). Hidden from the owner like any claim.
create or replace function public.claim_hint(
  p_slug text, p_hint_id uuid, p_giver_name text, p_giver_token text, p_note text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_occasion_id uuid := public.occasion_id_for_slug(p_slug);
  v_claim_id    uuid;
begin
  if v_occasion_id is null
     or not exists (select 1 from public.hints where id = p_hint_id and occasion_id = v_occasion_id) then
    raise exception 'hint not found' using errcode = 'P0002';
  end if;

  insert into public.claims (occasion_id, hint_id, giver_name, giver_token, note)
  values (v_occasion_id, p_hint_id, trim(p_giver_name), p_giver_token, p_note)
  returning id into v_claim_id;

  return v_claim_id;
end;
$$;

-- Unclaim (F8) or mark purchased. Only the browser token that made the claim can change it.
create or replace function public.update_my_claim(
  p_slug text, p_claim_id uuid, p_giver_token text, p_action text  -- 'unclaim' | 'purchased'
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.occasion_id_for_slug(p_slug) is null then
    raise exception 'share link not found' using errcode = 'P0002';
  end if;

  if p_action = 'unclaim' then
    delete from public.claims where id = p_claim_id and giver_token = p_giver_token;
  elsif p_action = 'purchased' then
    update public.claims set status = 'purchased' where id = p_claim_id and giver_token = p_giver_token;
  else
    raise exception 'unknown action %', p_action;
  end if;

  if not found then
    raise exception 'claim not found' using errcode = 'P0002';
  end if;
end;
$$;

-- Owner: revoke + regenerate the share link (F6). Old slug dies immediately.
create or replace function public.regenerate_share_slug(p_occasion_id uuid)
returns text
language plpgsql
security invoker  -- runs under the owner's RLS
set search_path = ''
as $$
declare
  v_slug text;
begin
  update public.occasions
  set share_slug = public.generate_share_slug(), share_enabled = true
  where id = p_occasion_id
  returning share_slug into v_slug;

  if v_slug is null then
    raise exception 'occasion not found' using errcode = 'P0002';
  end if;
  return v_slug;
end;
$$;

grant execute on function public.get_shared_occasion(text, text)                  to anon, authenticated;
grant execute on function public.claim_item(text, uuid, text, text, int)          to anon, authenticated;
grant execute on function public.claim_hint(text, uuid, text, text, text)         to anon, authenticated;
grant execute on function public.update_my_claim(text, uuid, text, text)          to anon, authenticated;
grant execute on function public.regenerate_share_slug(uuid)                      to authenticated;
revoke execute on function public.regenerate_share_slug(uuid)                     from anon;
