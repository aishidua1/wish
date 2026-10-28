import { BackLink, PageHeader } from "@/components/ui";
import { WishForm } from "@/components/wish-form";

export const metadata = { title: "Add a wish" };

export default function NewWishPage() {
  return (
    <>
      <BackLink href="/wishes" />
      <PageHeader title="Add a wish" />
      <WishForm />
    </>
  );
}
