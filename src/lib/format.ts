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
