import Link from "next/link";
import { formatPrice, hostname } from "@/lib/format";
import type { Item } from "@/lib/types";
import { PriorityTag } from "./ui";

/** One wish in a list. `href` makes the row a link; `trailing` adds a control on the right. */
export function ItemRow({
  item,
  href,
  leading,
  trailing,
}: {
  item: Item;
  href?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}) {
  const price = formatPrice(item.price, item.currency);
  const store = hostname(item.url);

  const body = (
    <>
      <div
        aria-hidden
        className="size-16 shrink-0 rounded-xl border border-line bg-paper-2"
        title="Item image (from link or upload)"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{item.name}</p>
        <p className="truncate text-sm text-muted">
          {[price, store ?? (item.url ? null : "No link"), item.quantity > 1 ? `×${item.quantity}` : null]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <div className="mt-1">
          <PriorityTag priority={item.priority} />
        </div>
      </div>
    </>
  );

  return (
    <li className="flex items-center gap-3 border-b border-line py-3 last:border-b-0">
      {leading}
      {href ? (
        <Link href={href} className="flex min-w-0 flex-1 items-center gap-3">
          {body}
        </Link>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-3">{body}</div>
      )}
      {trailing}
    </li>
  );
}
