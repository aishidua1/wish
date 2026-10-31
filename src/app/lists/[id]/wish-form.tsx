"use client";

import { Button, Field, Input, Textarea } from "@/components/ui";
import { newId } from "@/lib/wishlist-store";
import type { WishItem } from "@/lib/types";

// Add or edit a wish. Only the name is required; link and price help friends shop.
export function WishForm({
  item,
  onSave,
  onDelete,
}: {
  item?: WishItem;
  onSave: (item: WishItem) => void;
  onDelete?: () => void;
}) {
  return (
    <form
      className="mt-5 flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const text = (key: string) => String(data.get(key) ?? "").trim() || null;
        const price = text("price");
        onSave({
          id: item?.id ?? newId(),
          name: text("name") ?? "",
          url: text("url"),
          price: price ? Number(price) : null,
          note: text("note"),
          purchased: item?.purchased ?? false,
        });
      }}
    >
      <Field label="Link" hint="Paste the product page so friends can find it.">
        <Input type="url" name="url" inputMode="url" placeholder="https://" defaultValue={item?.url ?? ""} />
      </Field>
      <Field label="What is it?">
        <Input name="name" required placeholder="A good chef's knife" defaultValue={item?.name} />
      </Field>
      <Field label="Price">
        <Input name="price" type="number" inputMode="decimal" min={0} step="0.01" placeholder="0.00" defaultValue={item?.price ?? ""} />
      </Field>
      <Field label="Note" hint="Size, color, model: anything that helps.">
        <Textarea name="note" rows={2} defaultValue={item?.note ?? ""} />
      </Field>

      <Button type="submit" className="mt-1">
        {item ? "Save changes" : "Add to my list"}
      </Button>
      {onDelete && (
        <Button type="button" variant="ghost" onClick={onDelete}>
          Remove from list
        </Button>
      )}
    </form>
  );
}
