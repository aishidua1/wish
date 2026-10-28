import { notFound } from "next/navigation";
import { BackLink, Button, PageHeader } from "@/components/ui";
import { WishForm } from "@/components/wish-form";
import { getItem } from "@/lib/mock-data";

export const metadata = { title: "Edit wish" };

export default async function EditWishPage({ params }: PageProps<"/wishes/[id]">) {
  const { id } = await params;
  const item = getItem(id);
  if (!item) notFound();

  return (
    <>
      <BackLink href="/wishes" />
      <PageHeader title="Edit wish" />
      <WishForm item={item} />

      {/* F10: received items leave the master list and move to history. */}
      <section className="mt-10 flex flex-col gap-3 border-t border-line pt-6">
        <Button variant="secondary">Mark as received</Button>
        <Button variant="ghost" className="text-muted">
          Delete wish
        </Button>
      </section>
    </>
  );
}
