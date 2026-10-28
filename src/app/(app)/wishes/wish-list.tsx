"use client";

import { useState } from "react";
import { ItemRow } from "@/components/item-row";
import { Todo } from "@/components/ui";
import { PRIORITIES } from "@/lib/constants";
import type { Item, Priority } from "@/lib/types";

export function WishList({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState<Priority | "all">("all");
  const shown = filter === "all" ? items : items.filter((i) => i.priority === filter);

  return (
    <>
      <div role="group" aria-label="Filter by priority" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-4">
        {[{ value: "all" as const, label: "All" }, ...PRIORITIES].map((p) => (
          <button
            key={p.value}
            type="button"
            aria-pressed={filter === p.value}
            onClick={() => setFilter(p.value)}
            className="min-h-9 shrink-0 rounded-full border border-ink px-3.5 text-sm aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {p.label}
          </button>
        ))}
      </div>

      <ul>
        {shown.map((item) => (
          <ItemRow
            key={item.id}
            item={item}
            href={`/wishes/${item.id}`}
            leading={
              <span
                aria-hidden
                title="Drag to reorder"
                className="cursor-grab select-none px-1 text-lg leading-none text-line-strong"
              >
                ⋮⋮
              </span>
            }
          />
        ))}
      </ul>
      {shown.length === 0 && <p className="py-10 text-center text-muted">Nothing here yet.</p>}

      <div className="mt-6">
        <Todo>Drag to reorder (persist `position`), with a keyboard-accessible alternative.</Todo>
      </div>
    </>
  );
}
