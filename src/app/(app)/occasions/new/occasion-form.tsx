"use client";

import { useState } from "react";
import { ItemRow } from "@/components/item-row";
import { Sketch } from "@/components/sketch";
import { Button, Field, Input, Textarea, Todo } from "@/components/ui";
import { OCCASION_TYPES } from "@/lib/constants";
import type { Item, OccasionMode, OccasionType } from "@/lib/types";

const MODES: { value: OccasionMode; label: string; hint: string }[] = [
  { value: "items", label: "My list", hint: "Givers pick from wishes you choose" },
  { value: "hints", label: "Hints", hint: "Share interests and let them surprise you" },
  { value: "both", label: "Both", hint: "A list plus hints" },
];

// F5 (create occasion + pick items) and F21 (inspiration mode).
export function OccasionForm({ items }: { items: Item[] }) {
  const [type, setType] = useState<OccasionType>("birthday");
  const [mode, setMode] = useState<OccasionMode>("items");
  const [picked, setPicked] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <form className="flex flex-col gap-6">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">What&apos;s the occasion?</legend>
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(OCCASION_TYPES) as OccasionType[]).map((t) => (
            <label
              key={t}
              className="flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border border-line-strong p-2 text-sm has-checked:border-ink has-checked:ring-1 has-checked:ring-ink"
            >
              <input
                type="radio"
                name="type"
                value={t}
                checked={type === t}
                onChange={() => setType(t)}
                className="sr-only"
              />
              <Sketch name={OCCASION_TYPES[t].sketch} className="aspect-square w-full rounded-lg" />
              {OCCASION_TYPES[t].label}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Name">
        <Input name="name" required placeholder="30th Birthday" />
      </Field>
      <Field label="Date">
        <Input name="event_date" type="date" />
      </Field>
      <Field label="Message to givers" hint="Optional. Shown at the top of your share page.">
        <Textarea name="message" placeholder="No pressure — your company is the gift!" />
      </Field>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">What will you share?</legend>
        <div className="flex flex-col gap-2">
          {MODES.map((m) => (
            <label
              key={m.value}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line-strong px-3.5 py-2.5 has-checked:border-ink has-checked:ring-1 has-checked:ring-ink"
            >
              <input
                type="radio"
                name="mode"
                value={m.value}
                checked={mode === m.value}
                onChange={() => setMode(m.value)}
                className="accent-black"
              />
              <span>
                <span className="block text-sm font-medium">{m.label}</span>
                <span className="block text-xs text-muted">{m.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {mode !== "hints" && (
        <fieldset>
          <legend className="mb-1 text-sm font-medium">
            Pick wishes <span className="font-normal text-muted">· {picked.size} selected</span>
          </legend>
          <ul>
            {items.map((item) => (
              <ItemRow
                key={item.id}
                item={item}
                leading={
                  <input
                    type="checkbox"
                    name="item_ids"
                    value={item.id}
                    checked={picked.has(item.id)}
                    onChange={() => toggle(item.id)}
                    aria-label={`Include ${item.name}`}
                    className="size-5 accent-black"
                  />
                }
              />
            ))}
          </ul>
        </fieldset>
      )}

      {mode !== "items" && (
        <Todo>Hints editor: interests, sizes, brands, colors, themes, inspiration links/images (hints table).</Todo>
      )}

      <Button type="submit">Create & get link</Button>
      <Todo>Server action: insert occasion + occasion_items (+ hints), then go to /occasions/[id].</Todo>
    </form>
  );
}
