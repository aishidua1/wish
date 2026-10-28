import { ButtonLink, PageHeader } from "@/components/ui";
import { mockItems } from "@/lib/mock-data";
import { WishList } from "./wish-list";

export const metadata = { title: "Wishes" };

// Master list (F2, F4): every active wish, private to the owner.
export default function WishesPage() {
  const items = mockItems.filter((i) => i.status === "active");

  return (
    <>
      <PageHeader
        eyebrow="Master list · private"
        title="Wishes"
        action={
          <ButtonLink href="/wishes/new" className="px-4">
            Add
          </ButtonLink>
        }
      />
      <WishList items={items} />
    </>
  );
}
