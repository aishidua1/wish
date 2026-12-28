import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { DeleteListSheet } from "@/components/delete-list-sheet";
import { Drawing } from "@/components/drawings";
import { OccasionPicker } from "@/components/occasion-picker";
import { ShareSheetBody } from "@/components/share-sheet";
import { Sheet } from "@/components/sheet";
import { MissingList, PageSkeleton } from "@/components/skeleton";
import { Button, ButtonLink } from "@/components/ui";
import { WishRow, wishListClass } from "@/components/wish-row";
import { CURRENCIES, OCCASION_TYPES } from "@/lib/constants";
import { formatPrice, listTitle } from "@/lib/format";
import type { WishItem } from "@/lib/types";
import { useWishlist, useWishlists } from "@/lib/wishlist-store";
import { WishForm } from "./wish-form";

type Open = { kind: "add" } | { kind: "edit"; id: string } | { kind: "share" } | { kind: "delete" } | null;

const UNDO_MS = 8000;

// One list: name it, pick the occasion, add wishes, share.
export function Editor({ id }: { id: string }) {
  const navigate = useNavigate();
  const [, updateAll] = useWishlists();
  const [list, update] = useWishlist({ id });
  const [open, setOpen] = useState<Open>(null);
  const close = () => setOpen(null);
  const [pickingOccasion, setPickingOccasion] = useState(false);
  const [removed, setRemoved] = useState<{ item: WishItem; index: number } | null>(null);

  useEffect(() => {
    if (!removed) return;
    const timer = setTimeout(() => setRemoved(null), UNDO_MS);
    return () => clearTimeout(timer);
  }, [removed]);

  if (list === null) return <PageSkeleton />;
  if (list === undefined) {
    return (
      <MissingList>
        <ButtonLink href="/" variant="secondary" className="mt-8">
          Back to your lists
        </ButtonLink>
      </MissingList>
    );
  }

  const occasion = OCCASION_TYPES[list.occasion];
  const editing = open?.kind === "edit" ? list.items.find((i) => i.id === open.id) : undefined;
  const total = list.items.reduce((sum, i) => sum + (i.price ?? 0), 0);

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-32 pt-4">
      <title>{`${listTitle(list)} · wish.`}</title>
      <header className="flex items-center justify-between">
        <Link to="/" className="inline-flex min-h-11 items-center gap-1 text-sm text-muted hover:text-ink">
          <span aria-hidden>←</span> Lists
        </Link>
        <Button variant="secondary" className="min-h-10 px-4" onClick={() => setOpen({ kind: "share" })}>
          Share
        </Button>
      </header>

      <section className={`mt-2 rounded-3xl ${occasion.accent} px-5 pb-3 pt-4 transition-colors`}>
        <Drawing name={occasion.drawing} className="ml-auto -mb-3 h-24 w-auto" />
        <input
          aria-label="List name"
          value={list.title}
          placeholder="Untitled list"
          onChange={(e) => update((l) => ({ ...l, title: e.target.value }))}
          className="w-full rounded-lg bg-transparent font-display text-4xl leading-tight"
        />
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/75">
          <span>
            {list.items.length} {list.items.length === 1 ? "wish" : "wishes"}
            {total > 0 && ` · ${formatPrice(total, list.currency)}`}
          </span>
          <input
            type="date"
            aria-label="Date"
            value={list.eventDate ?? ""}
            onChange={(e) => update((l) => ({ ...l, eventDate: e.target.value || null }))}
            className="h-9 rounded-full bg-paper/60 px-3"
          />
          <select
            aria-label="Currency"
            value={list.currency}
            onChange={(e) => update((l) => ({ ...l, currency: e.target.value }))}
            className="h-9 rounded-full border-r-8 border-transparent bg-paper/60 pl-3"
          >
            {CURRENCIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        {/* Rarely needed once a list exists, so the choices stay tucked away. */}
        <button
          type="button"
          aria-expanded={pickingOccasion}
          onClick={() => setPickingOccasion(!pickingOccasion)}
          className="mt-1 min-h-11 text-sm underline underline-offset-4 hover:text-ink/70"
        >
          {pickingOccasion ? "Done" : "Wrong event?"}
        </button>
        {pickingOccasion && (
          <OccasionPicker value={list.occasion} onChange={(occasion) => update((l) => ({ ...l, occasion }))} />
        )}
      </section>

      {list.items.length > 0 ? (
        <ul className={wishListClass}>
          {list.items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setOpen({ kind: "edit", id: item.id })}
                className="block w-full transition-colors hover:bg-ink/[0.04] focus-visible:-outline-offset-2"
              >
                <span className="sr-only">Edit </span>
                <WishRow item={item} currency={list.currency} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-12 text-center">
          <Drawing name="gift-box" className="mx-auto w-48" />
          <p className="mt-4 text-muted">Nothing here yet. Add the first thing you&apos;re wishing for.</p>
        </div>
      )}

      <div className="mt-10 text-center">
        <Button variant="quiet" onClick={() => setOpen({ kind: "delete" })}>
          Delete list
        </Button>
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 flex flex-col items-center gap-3 px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <div role="status">
          {removed && (
            <p className="pointer-events-auto flex items-center gap-2 rounded-full border border-line-strong bg-paper pl-5 text-sm shadow-lg shadow-ink/15">
              <span className="max-w-52 truncate">Removed {removed.item.name}</span>
              <Button
                variant="ghost"
                onClick={() => {
                  update((l) => ({ ...l, items: l.items.toSpliced(removed.index, 0, removed.item) }));
                  setRemoved(null);
                }}
              >
                Undo
              </Button>
            </p>
          )}
        </div>
        <Button className="pointer-events-auto px-7 shadow-lg shadow-ink/15" onClick={() => setOpen({ kind: "add" })}>
          <span aria-hidden className="text-lg leading-none">+</span> Add a wish
        </Button>
      </div>

      <Sheet open={open?.kind === "add" || open?.kind === "edit"} onClose={close} title={editing ? "Edit wish" : "Add a wish"} guardUnsaved>
        {(open?.kind === "add" || editing) && (
          <WishForm
            key={editing?.id ?? "new"}
            item={editing}
            onSave={(item) => {
              update((l) => ({
                ...l,
                items: editing ? l.items.map((i) => (i.id === item.id ? item : i)) : [item, ...l.items],
              }));
              close();
            }}
            onDelete={
              editing &&
              (() => {
                setRemoved({ item: editing, index: list.items.indexOf(editing) });
                update((l) => ({ ...l, items: l.items.filter((i) => i.id !== editing.id) }));
                close();
              })
            }
          />
        )}
      </Sheet>

      <Sheet open={open?.kind === "share"} onClose={close} title="Share your list">
        {open?.kind === "share" && <ShareSheetBody slug={list.slug} title={listTitle(list)} />}
      </Sheet>

      <DeleteListSheet
        list={list}
        open={open?.kind === "delete"}
        onClose={close}
        onDelete={() => {
          navigate("/");
          updateAll((ls) => ls.filter((l) => l.id !== id));
        }}
      />
    </main>
  );
}
