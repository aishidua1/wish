import { useRef, useState } from "react";
import { Button, Field, Input, Textarea } from "@/components/ui";
import { normalizeUrl } from "@/lib/format";
import { shrinkPhoto } from "@/lib/photo";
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
  const form = useRef<HTMLFormElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState(item?.image ?? null);
  const [photo, setPhoto] = useState<"idle" | "loading" | "failed">("idle");

  async function choosePhoto(file: File | undefined) {
    if (!file) return;
    setPhoto("loading");
    try {
      setImage(await shrinkPhoto(file));
      setPhoto("idle");
    } catch {
      setPhoto("failed");
    }
  }

  return (
    <form
      ref={form}
      className="mt-5 flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const text = (key: string) => String(data.get(key) ?? "").trim() || null;
        const price = text("price");
        onSave({
          id: item?.id ?? newId(),
          name: text("name") ?? "",
          url: normalizeUrl(text("url")),
          price: price ? Number(price) : null,
          note: text("note"),
          image,
          purchased: item?.purchased ?? false,
        });
      }}
    >
      <Field label="Link" hint="Paste the product page so friends can find it.">
        <Input
          name="url"
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder="store.com/product"
          defaultValue={item?.url ?? ""}
          onChange={(e) => {
            const { value } = e.currentTarget;
            const ok = !value.trim() || normalizeUrl(value);
            e.currentTarget.setCustomValidity(ok ? "" : "Enter a web link, like store.com/product");
          }}
        />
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

      <div>
        <p className="mb-1.5 text-sm font-medium">Photo</p>
        <div className="flex items-center gap-3">
          {image && <img src={image} alt="Chosen photo" className="size-16 rounded-xl bg-paper-2 object-cover" />}
          <input
            ref={picker}
            type="file"
            accept="image/*"
            aria-label="Photo"
            hidden
            onChange={(e) => {
              void choosePhoto(e.target.files?.[0]);
              // Lets the same file be picked again after removing it.
              e.target.value = "";
            }}
          />
          <Button type="button" variant="secondary" disabled={photo === "loading"} onClick={() => picker.current?.click()}>
            {image ? "Change photo" : "Add a photo"}
          </Button>
          {image && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setImage(null);
                // Counts as an edit, so closing the sheet asks before discarding it.
                form.current?.dispatchEvent(new Event("input", { bubbles: true }));
              }}
            >
              Remove
            </Button>
          )}
        </div>
        <p aria-live="polite" className="mt-1.5 text-xs text-muted">
          {photo === "failed" ? "That photo couldn't be opened. Try a JPG or PNG." : "A picture or screenshot of the item."}
        </p>
      </div>

      <Button type="submit" className="mt-1" disabled={photo === "loading"}>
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
