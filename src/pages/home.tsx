import { Link, useNavigate } from "react-router";
import { useState, type ReactNode } from "react";
import { DeleteListSheet } from "@/components/delete-list-sheet";
import { Drawing } from "@/components/drawings";
import { ShareSheetBody } from "@/components/share-sheet";
import { Sheet } from "@/components/sheet";
import { PageSkeleton } from "@/components/skeleton";
import { Button } from "@/components/ui";
import { OCCASION_TYPES } from "@/lib/constants";
import { formatDate, listTitle } from "@/lib/format";
import type { Wishlist } from "@/lib/types";
import { resetWishlists, useWishlists } from "@/lib/wishlist-store";
import { NewListForm } from "./new-list-form";

type Open = { kind: "new" } | { kind: "reset" } | { kind: "share"; list: Wishlist } | { kind: "delete"; list: Wishlist } | null;

// All of your lists, one per occasion. Tap a list to edit it.
export function Home() {
  const navigate = useNavigate();
  const [lists, update] = useWishlists();
  const [open, setOpen] = useState<Open>(null);
  const close = () => setOpen(null);

  if (lists === null) return <PageSkeleton />;

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-32 pt-4">
      <title>wish.</title>
      <p className="font-display text-3xl">wish.</p>
      <h1 className="mt-6 font-display text-4xl leading-tight">Your lists</h1>

      {lists.length > 0 ? (
        <ul className="mt-6 flex flex-col gap-3">
          {lists.map((list) => (
            <ListRow
              key={list.id}
              list={list}
              onShare={() => setOpen({ kind: "share", list })}
              onDelete={() => setOpen({ kind: "delete", list })}
            />
          ))}
        </ul>
      ) : (
        <div className="mt-12 text-center">
          <Drawing name="gift-box" className="mx-auto w-48" />
          <p className="mt-4 text-muted">No lists yet. Start one for your next occasion.</p>
        </div>
      )}

      <p className="mt-10 text-center text-xs text-muted">
        Prototype with sample data, saved in this browser.{" "}
        <button type="button" onClick={() => setOpen({ kind: "reset" })} className="min-h-11 px-2 underline underline-offset-4">
          Reset
        </button>
      </p>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 flex justify-center pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <Button className="pointer-events-auto px-7 shadow-lg shadow-ink/15" onClick={() => setOpen({ kind: "new" })}>
          <span aria-hidden className="text-lg leading-none">+</span> New list
        </Button>
      </div>

      <Sheet open={open?.kind === "new"} onClose={close} title="New list" guardUnsaved>
        {open?.kind === "new" && (
          <NewListForm
            onCreate={(list) => {
              update((ls) => [list, ...ls]);
              navigate(`/lists/${list.id}`);
            }}
          />
        )}
      </Sheet>

      <Sheet open={open?.kind === "share"} onClose={close} title="Share your list">
        {open?.kind === "share" && <ShareSheetBody slug={open.list.slug} title={listTitle(open.list)} />}
      </Sheet>

      <Sheet open={open?.kind === "reset"} onClose={close} title="Reset everything?">
        <p className="mt-2 text-muted">
          All your lists and wishes in this browser will be replaced with the samples. This can&apos;t be undone.
        </p>
        <div className="mt-5 flex gap-2">
          <Button variant="secondary" className="flex-1" onClick={close}>
            Keep my lists
          </Button>
          <Button
            className="flex-1"
            onClick={() => {
              resetWishlists();
              close();
            }}
          >
            Reset
          </Button>
        </div>
      </Sheet>

      <DeleteListSheet
        list={open?.kind === "delete" ? open.list : undefined}
        open={open?.kind === "delete"}
        onClose={close}
        onDelete={() => {
          if (open?.kind === "delete") update((ls) => ls.filter((l) => l.id !== open.list.id));
          close();
        }}
      />
    </main>
  );
}

function ListRow({ list, onShare, onDelete }: { list: Wishlist; onShare: () => void; onDelete: () => void }) {
  const occasion = OCCASION_TYPES[list.occasion];
  const count = list.items.length;
  const href = `/lists/${list.id}`;

  return (
    <li className="relative rounded-3xl border border-line bg-paper p-3 transition-shadow hover:shadow-md hover:shadow-ink/10">
      <Link to={href} className="block rounded-2xl">
        <div className="flex items-center gap-4">
          <div className={`${occasion.accent} flex size-20 shrink-0 items-center justify-center rounded-2xl p-1.5`}>
            <Drawing name={occasion.drawing} className="w-full" />
          </div>
          <div className="min-w-0">
            <p className="line-clamp-2 pr-20 font-display text-2xl leading-tight">{listTitle(list)}</p>
            <p className="mt-0.5 truncate text-sm text-muted">
              {[occasion.label, formatDate(list.eventDate)].filter(Boolean).join(" · ")}
            </p>
            <p className="text-sm text-muted">
              {count} {count === 1 ? "wish" : "wishes"}
            </p>
          </div>
        </div>
      </Link>
      <div className="absolute right-2 top-1.5 flex">
        <IconButton label={`Share ${listTitle(list)}`} onClick={onShare}>
          <path d="M10 12.5V3M6.5 6 10 2.5 13.5 6M6 9H4.5v8.5h11V9H14" />
        </IconButton>
        <IconButton label={`Delete ${listTitle(list)}`} onClick={onDelete}>
          <path d="M3.5 5.5h13M7.5 5.5v-2h5v2M5 5.5l.8 12h8.4l.8-12M8.3 8.5v6M11.7 8.5v6" />
        </IconButton>
      </div>
    </li>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
    >
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </button>
  );
}
