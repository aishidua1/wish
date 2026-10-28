"use client";

import { PRIORITIES } from "@/lib/constants";
import type { Item } from "@/lib/types";
import { Button, Field, Input, Textarea, Todo, inputClass } from "./ui";

// Add / edit a wish (F2, F3). Only `name` is required; a link is optional.
export function WishForm({ item }: { item?: Item }) {
  const editing = Boolean(item);

  return (
    <form className="flex flex-col gap-5">
      <div className="rounded-2xl border border-ink p-4">
        <Field label="Paste a link" hint="We'll fill in the title, image, and price. You can change anything.">
          <div className="flex gap-2">
            <Input type="url" name="url" inputMode="url" placeholder="https://" defaultValue={item?.url ?? ""} />
            <Button type="button" variant="secondary" className="shrink-0 px-4">
              Fetch
            </Button>
          </div>
        </Field>
      </div>

      <div className="flex gap-4">
        <div
          aria-label="Item image"
          className="flex size-24 shrink-0 items-center justify-center rounded-xl border border-dashed border-line-strong bg-paper-2 text-center text-[11px] text-muted"
        >
          Image
        </div>
        <div className="flex-1">
          <Field label="What is it?">
            <Input name="name" required placeholder="A good chef's knife" defaultValue={item?.name} />
          </Field>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_auto] gap-3">
        <Field label="Price">
          <Input name="price" type="number" inputMode="decimal" min={0} step="0.01" defaultValue={item?.price ?? ""} />
        </Field>
        <Field label="Currency">
          <select name="currency" defaultValue={item?.currency ?? "USD"} className={inputClass}>
            {["USD", "EUR", "GBP", "CAD", "INR"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Priority</legend>
        <div className="grid grid-cols-3 gap-2">
          {PRIORITIES.map((p) => (
            <label
              key={p.value}
              className="flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-line-strong px-2 text-center text-sm has-checked:border-ink has-checked:bg-ink has-checked:text-paper"
            >
              <input
                type="radio"
                name="priority"
                value={p.value}
                defaultChecked={(item?.priority ?? "would_love") === p.value}
                className="sr-only"
              />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Quantity">
        <Input name="quantity" type="number" min={1} defaultValue={item?.quantity ?? 1} className="w-24" />
      </Field>

      <Field label="Notes" hint="Size, color, model — anything that helps.">
        <Textarea name="notes" defaultValue={item?.notes ?? ""} />
      </Field>

      <Button type="submit">{editing ? "Save changes" : "Add to my list"}</Button>
      <Todo>
        {editing ? "Server action: update item." : "Server action: insert item."} Link fetch → /api/unfurl (server-side,
        timeouts, block private IPs).
      </Todo>
    </form>
  );
}
