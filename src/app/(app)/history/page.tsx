import { ItemRow } from "@/components/item-row";
import { Sketch } from "@/components/sketch";
import { PageHeader } from "@/components/ui";
import { formatDate } from "@/lib/format";
import { mockItems } from "@/lib/mock-data";

export const metadata = { title: "History" };

// F10: wishes marked received. They leave the master list but are kept here.
export default function HistoryPage() {
  const received = mockItems.filter((i) => i.status === "received");

  return (
    <>
      <PageHeader eyebrow="Received" title="History" />
      {received.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <Sketch name="open-gift-box" className="aspect-[3/2] w-full" />
          <p className="text-muted">Gifts you mark as received will show up here.</p>
        </div>
      ) : (
        <ul>
          {received.map((item) => (
            <ItemRow
              key={item.id}
              item={item}
              trailing={<span className="text-xs text-muted">{formatDate(item.received_at)}</span>}
            />
          ))}
        </ul>
      )}
    </>
  );
}
