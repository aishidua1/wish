import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sketch } from "@/components/sketch";
import { Todo } from "@/components/ui";
import { HINT_KINDS, OCCASION_TYPES, PRIORITIES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { getOccasionBySlug, hintsFor, itemsFor, mockProfile } from "@/lib/mock-data";
import { ClaimableItem, FirstVisitNote } from "./claim";

// Public giver page (F7, F8, F21). No login. Unlisted: never indexed.
// Real data comes from a security-definer RPC (get_shared_occasion) since
// anonymous users have no direct table access.
export async function generateMetadata({ params }: PageProps<"/s/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const occasion = getOccasionBySlug(slug);
  const title = occasion ? `${mockProfile.display_name}'s ${occasion.name}` : "Wishlist";
  return {
    title,
    robots: { index: false, follow: false },
    // Texted link previews (iMessage / WhatsApp). Add an og:image route later.
    openGraph: { title, description: occasion?.message ?? "See the wish list and claim a gift." },
  };
}

export default async function SharePage({ params }: PageProps<"/s/[slug]">) {
  const { slug } = await params;
  const occasion = getOccasionBySlug(slug);
  if (!occasion) notFound();

  const type = OCCASION_TYPES[occasion.type];
  const rank = (p: string) => PRIORITIES.find((x) => x.value === p)!.rank;
  const items = itemsFor(occasion).sort((a, b) => rank(b.priority) - rank(a.priority));
  const hints = hintsFor(occasion.id);

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-16 pt-6">
      <header>
        <Sketch name={type.sketch} className="aspect-[2/1] w-full" />
        <p className="mt-5 text-xs uppercase tracking-widest text-muted">
          {[`${mockProfile.display_name}'s ${type.label.toLowerCase()}`, formatDate(occasion.event_date)]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <h1 className="font-display text-4xl leading-tight">{occasion.name}</h1>
        {occasion.message && <p className="mt-2 text-muted">“{occasion.message}”</p>}
      </header>

      <div className="mt-6">
        <FirstVisitNote />
      </div>

      {occasion.mode !== "hints" && (
        <section className="mt-8">
          <h2 className="font-display text-2xl">Wish list</h2>
          <ul>
            {items.map((item) => (
              <ClaimableItem key={item.id} item={{ ...item, claimed_quantity: 0 }} />
            ))}
          </ul>
        </section>
      )}

      {occasion.mode !== "items" && (
        <section className="mt-8">
          <h2 className="font-display text-2xl">Hints</h2>
          <p className="text-sm text-muted">Pick something yourself — note it so others don&apos;t overlap.</p>
          <ul className="mt-3 flex flex-col gap-2">
            {hints.map((h) => (
              <li key={h.id} className="rounded-xl border border-line p-3">
                <p className="text-xs text-muted">{HINT_KINDS[h.kind]}</p>
                <p>{h.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <Todo>“I&apos;m getting…” note for hint-based gifts (stored as a claim, hidden from the owner).</Todo>
          </div>
        </section>
      )}

      <footer className="mt-12 border-t border-line pt-6 text-center text-sm text-muted">
        Made with Wishlist ·{" "}
        <Link href="/" className="text-ink underline underline-offset-4">
          Start your own
        </Link>
      </footer>
    </main>
  );
}
