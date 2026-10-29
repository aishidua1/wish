import type { ReactNode } from "react";
import { TILE_RATIOS, TINTS } from "@/lib/constants";
import { formatPrice, hostname } from "@/lib/format";
import type { WishItem } from "@/lib/types";

// Stable per item, so a card keeps its tint and shape between renders.
function hash(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  // Mix the bits so near-identical ids (i1, i2…) still spread out.
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995) >>> 0;
  return (h ^ (h >>> 15)) >>> 0;
}

/**
 * One wish as a Pinterest-style card. The tinted tile stands in for the
 * product image until links are unfurled. `children` adds actions below.
 */
export function WishCard({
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
  const h = hash(item.id);
  const tint = TINTS[h % TINTS.length];
  const ratio = TILE_RATIOS[(h >>> 3) % TILE_RATIOS.length];
  const meta = [formatPrice(item.price, currency), hostname(item.url)].filter(Boolean).join(" · ");

  return (
    <div className={`text-left transition-opacity ${dimmed ? "opacity-55" : ""}`}>
      <div aria-hidden className={`${tint} ${ratio} flex items-center justify-center rounded-2xl`}>
        <span className="font-display text-5xl text-ink/70">{item.name.charAt(0)}</span>
      </div>
      <div className="px-1 pt-2">
        <p className="font-medium leading-snug">{item.name}</p>
        {meta && <p className="truncate text-sm text-muted">{meta}</p>}
        {item.note && <p className="mt-0.5 text-sm text-muted">“{item.note}”</p>}
        {children}
      </div>
    </div>
  );
}
