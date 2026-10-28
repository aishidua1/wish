import { notFound } from "next/navigation";
import { ItemRow } from "@/components/item-row";
import { Sketch } from "@/components/sketch";
import { BackLink, Todo } from "@/components/ui";
import { HINT_KINDS, OCCASION_TYPES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { getOccasion, hintsFor, itemsFor } from "@/lib/mock-data";
import { ShareCard, SurpriseToggle } from "./controls";

export const metadata = { title: "Occasion" };

// Owner's view of one occasion. Never shows claim data while surprise mode is
// on — and the real query must not even fetch it (enforced by RLS).
export default async function OccasionPage({ params }: PageProps<"/occasions/[id]">) {
  const { id } = await params;
  const occasion = getOccasion(id);
  if (!occasion) notFound();

  const items = itemsFor(occasion);
  const hints = hintsFor(occasion.id);
  const type = OCCASION_TYPES[occasion.type];

  return (
    <>
      <BackLink href="/home" label="Your lists" />

      <header className="pb-6 pt-2">
        <Sketch name={type.sketch} className="aspect-[2/1] w-full" />
        <p className="mt-5 text-xs uppercase tracking-widest text-muted">
          {[type.label, formatDate(occasion.event_date)].filter(Boolean).join(" · ")}
        </p>
        <h1 className="font-display text-4xl leading-tight">{occasion.name}</h1>
        {occasion.message && <p className="mt-2 text-muted">“{occasion.message}”</p>}
      </header>

      <div className="flex flex-col gap-3">
        <ShareCard slug={occasion.share_slug} />
        <SurpriseToggle initial={occasion.surprise_mode} />
      </div>

      {occasion.mode !== "hints" && (
        <section className="mt-8">
          <h2 className="font-display text-2xl">Wishes</h2>
          <ul>
            {items.map((item) => (
              <ItemRow key={item.id} item={item} href={`/wishes/${item.id}`} />
            ))}
          </ul>
        </section>
      )}

      {occasion.mode !== "items" && (
        <section className="mt-8">
          <h2 className="font-display text-2xl">Hints</h2>
          <ul className="mt-2 flex flex-col gap-2">
            {hints.map((h) => (
              <li key={h.id} className="rounded-xl border border-line p-3">
                <p className="text-xs text-muted">{HINT_KINDS[h.kind]}</p>
                <p>{h.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-8">
        <Todo>Edit occasion (details, items, hints), delete occasion, mark items received after the event.</Todo>
      </div>
    </>
  );
}
