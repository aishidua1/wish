export function formatPrice(price: number | null, currency: string) {
  if (price == null) return null;
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(price);
}

// Event dates are calendar dates (no time), so format in UTC to avoid
// off-by-one days and server/client hydration mismatches.
export function formatDate(iso: string | null) {
  if (!iso) return null;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function hostname(url: string | null) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/** Lists can be left without a name while editing; friends should still see a heading. */
export const listTitle = (list: { title: string }) => list.title.trim() || "Untitled list";

/** Accepts links with or without https:// and returns a full web link, or null if it isn't one. */
export function normalizeUrl(text: string | null) {
  const trimmed = text?.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    return url.hostname.includes(".") && !url.username ? url.href : null;
  } catch {
    return null;
  }
}
