"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DeleteListSheet } from "@/components/delete-list-sheet";
import { Drawing } from "@/components/drawings";
import { ShareSheetBody } from "@/components/share-sheet";
import { Sheet } from "@/components/sheet";
import { PageSkeleton } from "@/components/skeleton";
import { Button, ButtonLink } from "@/components/ui";
import { OCCASION_TYPES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import type { Wishlist } from "@/lib/types";
import { resetWishlists, useWishlists } from "@/lib/wishlist-store";
import { NewListForm } from "./new-list-form";

type Open = { kind: "new" } | { kind: "share"; list: Wishlist } | { kind: "delete"; list: Wishlist } | null;

// All of your lists, one per occasion. Tap a list to edit it.
export function Home() {
  const router = useRouter();
  const [lists, update] = useWishlists();
  const [open, setOpen] = useState<Open>(null);
  const close = () => setOpen(null);

  if (lists === null) return <PageSkeleton />;

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-32 pt-4">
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
        <button type="button" onClick={resetWishlists} className="underline underline-offset-4">
          Reset
        </button>
      </p>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 flex justify-center pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <Button className="pointer-events-auto px-7 shadow-lg shadow-ink/15" onClick={() => setOpen({ kind: "new" })}>
          <span aria-hidden className="text-lg leading-none">+</span> New list
        </Button>
      </div>

      <Sheet open={open?.kind === "new"} onClose={close} title="New list">
        {open?.kind === "new" && (
          <NewListForm
            onCreate={(list) => {
              update((ls) => [list, ...ls]);
              router.push(`/lists/${list.id}`);
            }}
          />
        )}
      </Sheet>

      <Sheet open={open?.kind === "share"} onClose={close} title="Share your list">
        {open?.kind === "share" && <ShareSheetBody slug={open.list.slug} title={open.list.title} />}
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
    <li className="rounded-3xl border border-line bg-paper p-3 transition-shadow hover:shadow-md hover:shadow-ink/10">
      <Link href={href} className="flex items-center gap-4 rounded-2xl">
        <div className={`${occasion.accent} flex size-20 shrink-0 items-center justify-center rounded-2xl p-1.5`}>
          <Drawing name={occasion.drawing} className="w-full" />
        </div>
        <div className="min-w-0">
          <p className="line-clamp-2 font-display text-2xl leading-tight">{list.title || "Untitled list"}</p>
          <p className="mt-0.5 truncate text-sm text-muted">
            {[occasion.label, formatDate(list.eventDate)].filter(Boolean).join(" · ")}
          </p>
          <p className="text-sm text-muted">
            {count} {count === 1 ? "wish" : "wishes"}
          </p>
        </div>
      </Link>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <ButtonLink href={href} className="px-3">
          View
        </ButtonLink>
        <Button variant="secondary" className="px-3" onClick={onShare} aria-label={`Share ${list.title}`}>
          Share
        </Button>
        <Button variant="quiet" className="px-3" onClick={onDelete} aria-label={`Delete ${list.title}`}>
          Delete
        </Button>
      </div>
    </li>
  );
}
