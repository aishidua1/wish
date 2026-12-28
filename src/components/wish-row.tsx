import type { ReactNode } from "react";
import { TINTS } from "@/lib/constants";
import { formatPrice, hostname } from "@/lib/format";
import type { WishItem } from "@/lib/types";

// Stable per item, so a wish without a photo keeps its tint between renders.
function hash(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  // Mix the bits so near-identical ids (i1, i2…) still spread out.
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995) >>> 0;
  return (h ^ (h >>> 15)) >>> 0;
}

/** Small square picture of a wish, or its initial on a tint until a photo is added. */
function WishThumb({ item }: { item: WishItem }) {
  if (item.image) {
    // Decorative: the name is always next to it.
    return <img src={item.image} alt="" className="size-16 shrink-0 rounded-xl bg-paper-2 object-cover" />;
  }
  return (
    <span
      aria-hidden
      className={`${TINTS[hash(item.id) % TINTS.length]} flex size-16 shrink-0 items-center justify-center rounded-xl font-display text-2xl text-ink/70`}
    >
      {item.name.charAt(0)}
    </span>
  );
}

/** One wish as a list row: picture, then details. `children` adds actions below the details. */
export function WishRow({
  item,
  currency,
  dimmed = false,
  children,
}: {
  item: WishItem;
  currency: string;
  dimmed?: boolean;
  children?: ReactNode;
}) {
  const meta = [formatPrice(item.price, currency), hostname(item.url)].filter(Boolean).join(" · ");

  return (
    <div className={`flex gap-4 p-3 text-left transition-opacity ${dimmed ? "opacity-55" : ""}`}>
      <WishThumb item={item} />
      <div className="min-w-0 flex-1 self-center">
        <p className="font-medium leading-snug wrap-anywhere">{item.name}</p>
        {meta && <p className="truncate text-sm text-muted">{meta}</p>}
        {item.note && <p className="mt-0.5 text-sm text-muted wrap-anywhere">“{item.note}”</p>}
        {children}
      </div>
    </div>
  );
}

/** Shared container look for a list of wish rows. */
export const wishListClass = "mt-6 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-paper";
