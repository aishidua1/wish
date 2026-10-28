import { BackLink, PageHeader } from "@/components/ui";
import { mockItems } from "@/lib/mock-data";
import { OccasionForm } from "./occasion-form";

export const metadata = { title: "New occasion" };

export default function NewOccasionPage() {
  return (
    <>
      <BackLink href="/home" />
      <PageHeader title="New occasion" />
      <OccasionForm items={mockItems.filter((i) => i.status === "active")} />
    </>
  );
}
