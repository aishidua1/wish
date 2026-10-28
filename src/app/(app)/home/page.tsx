import Link from "next/link";
import { Sketch } from "@/components/sketch";
import { ButtonLink, PageHeader } from "@/components/ui";
import { OCCASION_TYPES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { mockOccasions, mockProfile } from "@/lib/mock-data";

export const metadata = { title: "Your lists" };

// Home: one-column dashboard of the owner's occasions (inspo wireframe).
export default function HomePage() {
  const occasions = mockOccasions;

  return (
    <>
      <PageHeader
        eyebrow={`Hi, ${mockProfile.display_name}`}
        title="Your lists"
        action={
          <ButtonLink href="/occasions/new" variant="secondary" className="px-4">
            New
          </ButtonLink>
        }
      />

      {occasions.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <Sketch name="empty-lists" className="aspect-[4/3] w-full" />
          <p className="text-muted">No occasions yet. Make one to get a share link.</p>
          <ButtonLink href="/occasions/new">Create an occasion</ButtonLink>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {occasions.map((o) => (
            <li key={o.id}>
              <Link
                href={`/occasions/${o.id}`}
                className="flex items-center gap-4 rounded-2xl border border-ink p-3 transition-colors hover:bg-paper-2"
              >
                <Sketch name={OCCASION_TYPES[o.type].sketch} className="size-16 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-2xl leading-tight">{o.name}</p>
                  <p className="text-sm text-muted">
                    {[OCCASION_TYPES[o.type].label, formatDate(o.event_date), `${o.item_ids.length} wishes`]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <span className="text-sm font-medium">View</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link
        href="/wishes"
        className="mt-6 flex items-center justify-between rounded-2xl bg-paper-2 p-4 text-sm"
      >
        <span>
          <span className="font-medium">Master list</span>
          <span className="block text-muted">Everything you want, all year. Private.</span>
        </span>
        <span aria-hidden>→</span>
      </Link>
    </>
  );
}
