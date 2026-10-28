# Wishlist

One wish list for life, shared per occasion. Next.js (App Router) + Tailwind, with Supabase planned for auth and data.

```bash
npm install
npm run dev   # http://localhost:3000
```

All screens run on placeholder data from `src/lib/mock-data.ts` until Supabase is wired up.

## Routes

| Route | Screen | Who |
| --- | --- | --- |
| `/` | Welcome | signed out |
| `/signup`, `/login` | Magic link + Google | signed out |
| `/onboarding` | 4-step walkthrough (skippable) | new owner |
| `/home` | Your lists (occasions) | owner |
| `/wishes` | Master list | owner |
| `/wishes/new`, `/wishes/[id]` | Add / edit a wish | owner |
| `/occasions/new` | Create occasion, pick wishes or hints | owner |
| `/occasions/[id]` | Occasion: share link, surprise mode, wishes, hints | owner |
| `/history` | Received gifts | owner |
| `/account` | Profile, sign out | owner |
| `/s/[slug]` | Public share page: claim gifts, no login, `noindex` | giver |

Owner screens live in `src/app/(app)/` and share the bottom nav.

## Design

- Monochrome tokens in `src/app/globals.css` (`paper`, `paper-2`, `line`, `muted`, `ink`).
- `<Sketch name="…" />` (`src/components/sketch.tsx`) marks each spot where a line drawing will go. Each occasion type maps to one in `src/lib/constants.ts`.
- `<Todo>` blocks mark features that aren't built yet.

## Database

`supabase/migrations/0001_initial_schema.sql` sets up the tables, row-level security, and the anonymous giver functions (`get_shared_occasion`, `claim_item`, `claim_hint`, `update_my_claim`). Surprise mode is enforced by RLS on `claims`. Apply it with `supabase db push` or paste it into the SQL editor.
