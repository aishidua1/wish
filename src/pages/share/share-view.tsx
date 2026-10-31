import { Drawing } from "@/components/drawings";
import { MissingList, PageSkeleton } from "@/components/skeleton";
import { Button, ButtonLink } from "@/components/ui";
import { WishCard } from "@/components/wish-card";
import { OCCASION_TYPES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { useWishlist } from "@/lib/wishlist-store";

// What friends see. Marking a gift purchased greys it out for everyone else
// so no one doubles up; the owner's screen never shows it (keeps the surprise).
export function ShareView({ slug }: { slug: string }) {
  const [list, update] = useWishlist({ slug });
  if (list === null) return <PageSkeleton />;
  if (list === undefined) return <MissingList />;

  const occasion = OCCASION_TYPES[list.occasion];
  // Still-available gifts first.
  const items = [...list.items].sort((a, b) => Number(a.purchased) - Number(b.purchased));

  const setPurchased = (id: string, purchased: boolean) =>
    update((l) => ({ ...l, items: l.items.map((i) => (i.id === id ? { ...i, purchased } : i)) }));

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-16 pt-4">
      {/* Unlisted: keep share pages out of search. */}
      <title>A wish list · wish.</title>
      <meta name="robots" content="noindex, nofollow" />
      <header className={`rounded-3xl ${occasion.accent} p-5`}>
        <Drawing name={occasion.drawing} className="mx-auto h-36 w-auto" />
        <p className="mt-4 text-xs uppercase tracking-widest text-ink/70">
          {[occasion.label, formatDate(list.eventDate)].filter(Boolean).join(" · ")}
        </p>
        <h1 className="font-display text-4xl leading-tight">{list.title}</h1>
      </header>

      <p className="mt-4 rounded-2xl bg-paper-2 p-3 text-sm">
        Found something? Tap <strong>I&apos;ll get this</strong> so no one doubles up. They won&apos;t see it.
      </p>

      <ul className="mt-6 columns-2 gap-3">
        {items.map((item) => (
          <li key={item.id} className="mb-5 break-inside-avoid">
            <WishCard item={item} currency={list.currency} dimmed={item.purchased}>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                {item.purchased ? (
                  <>
                    <span className="text-sm font-medium">✓ Purchased</span>
                    <button
                      type="button"
                      onClick={() => setPurchased(item.id, false)}
                      className="min-h-9 text-sm text-muted underline underline-offset-4"
                    >
                      Undo
                    </button>
                  </>
                ) : (
                  <>
                    <Button className="min-h-9 px-3.5" onClick={() => setPurchased(item.id, true)}>
                      I&apos;ll get this
                    </Button>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-9 content-center rounded text-sm underline underline-offset-4 hover:text-muted"
                      >
                        Shop
                      </a>
                    )}
                  </>
                )}
              </div>
            </WishCard>
          </li>
        ))}
      </ul>

      <footer className="mt-12 border-t border-line pt-6 text-center">
        <p className="text-sm text-muted">Want one for your next occasion?</p>
        <ButtonLink href="/" variant="secondary" className="mt-3">
          Make your own wish list
        </ButtonLink>
      </footer>
    </main>
  );
}
