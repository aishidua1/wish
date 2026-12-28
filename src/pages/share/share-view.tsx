import { Link, useSearchParams } from "react-router";
import { Drawing } from "@/components/drawings";
import { MissingList, PageSkeleton } from "@/components/skeleton";
import { Button, ButtonLink } from "@/components/ui";
import { WishRow, wishListClass } from "@/components/wish-row";
import { OCCASION_TYPES } from "@/lib/constants";
import { formatDate, listTitle, normalizeUrl } from "@/lib/format";
import { useWishlist } from "@/lib/wishlist-store";

// What friends see. Marking a gift purchased greys it out for everyone else
// so no one doubles up; the owner's screen never shows it (keeps the surprise).
export function ShareView({ slug }: { slug: string }) {
  const [list, update] = useWishlist({ slug });
  const [params] = useSearchParams();
  // The owner checking their own list: never reveal what's been bought.
  const preview = params.has("preview");
  if (list === null) return <PageSkeleton />;
  if (list === undefined) return <MissingList />;

  const occasion = OCCASION_TYPES[list.occasion];
  // Still-available gifts first.
  const items = preview
    ? list.items.map((i) => ({ ...i, purchased: false }))
    : [...list.items].sort((a, b) => Number(a.purchased) - Number(b.purchased));

  const setPurchased = (id: string, purchased: boolean) =>
    update((l) => ({ ...l, items: l.items.map((i) => (i.id === id ? { ...i, purchased } : i)) }));

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-16 pt-4">
      {/* Unlisted: keep share pages out of search. */}
      <title>A wish list · wish.</title>
      <meta name="robots" content="noindex, nofollow" />
      {preview && (
        <div className="mb-2 flex items-center justify-between gap-3 text-sm text-muted">
          <Link to={`/lists/${list.id}`} className="inline-flex min-h-11 items-center gap-1 hover:text-ink">
            <span aria-hidden>←</span> Back to editing
          </Link>
          <span className="text-right">Preview. Purchases are hidden.</span>
        </div>
      )}
      <header className={`rounded-3xl ${occasion.accent} p-5`}>
        <Drawing name={occasion.drawing} className="mx-auto h-36 w-auto" />
        <p className="mt-4 text-xs uppercase tracking-widest text-ink/70">
          {[occasion.label, formatDate(list.eventDate)].filter(Boolean).join(" · ")}
        </p>
        <h1 className="font-display text-4xl leading-tight">{listTitle(list)}</h1>
      </header>

      {items.length > 0 ? (
        <p className="mt-4 rounded-2xl bg-paper-2 p-3 text-sm">
          Found something? Tap <strong>I&apos;ll get this</strong> so no one doubles up. They won&apos;t see it.
        </p>
      ) : (
        <div className="mt-12 text-center">
          <Drawing name="gift-box" className="mx-auto w-48" />
          <p className="mt-4 text-muted">No wishes yet. Check back soon.</p>
        </div>
      )}

      {items.length > 0 && (
        <ul className={wishListClass}>
          {items.map((item) => {
            const shopUrl = normalizeUrl(item.url);
            return (
              <li key={item.id}>
                <WishRow item={item} currency={list.currency} dimmed={item.purchased}>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                    {item.purchased ? (
                      <>
                        <span className="text-sm font-medium">✓ Purchased</span>
                        <button
                          type="button"
                          aria-label={`Undo: ${item.name}`}
                          onClick={() => setPurchased(item.id, false)}
                          className="min-h-9 text-sm text-muted underline underline-offset-4"
                        >
                          Undo
                        </button>
                      </>
                    ) : (
                      <Button
                        className="min-h-9 px-3.5"
                        disabled={preview}
                        aria-label={`I'll get this: ${item.name}`}
                        onClick={() => setPurchased(item.id, true)}
                      >
                        I&apos;ll get this
                      </Button>
                    )}
                    {shopUrl && (
                      <a
                        href={shopUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Shop: ${item.name}`}
                        className="min-h-9 content-center rounded text-sm underline underline-offset-4 hover:text-muted"
                      >
                        Shop
                      </a>
                    )}
                  </div>
                </WishRow>
              </li>
            );
          })}
        </ul>
      )}

      <footer className="mt-12 border-t border-line pt-6 text-center">
        <p className="text-sm text-muted">Want one for your next occasion?</p>
        <ButtonLink href="/" variant="secondary" className="mt-3">
          Make your own wish list
        </ButtonLink>
      </footer>
    </main>
  );
}
