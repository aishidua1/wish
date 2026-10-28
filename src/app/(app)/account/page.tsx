import Link from "next/link";
import { Button, PageHeader, Todo } from "@/components/ui";
import { mockProfile } from "@/lib/mock-data";

export const metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <>
      <PageHeader title="Account" />

      <div className="flex items-center gap-4">
        <div aria-hidden className="size-14 rounded-full border border-ink bg-paper-2" />
        <div>
          <p className="font-medium">{mockProfile.display_name}</p>
          <p className="text-sm text-muted">you@example.com</p>
        </div>
      </div>

      <ul className="mt-8 divide-y divide-line border-y border-line">
        <li>
          <Link href="/onboarding" className="flex min-h-14 items-center justify-between">
            How it works <span aria-hidden>→</span>
          </Link>
        </li>
        <li>
          <Link href="/history" className="flex min-h-14 items-center justify-between">
            Received gifts <span aria-hidden>→</span>
          </Link>
        </li>
      </ul>

      <Button variant="secondary" className="mt-8 w-full">
        Sign out
      </Button>
      <div className="mt-6">
        <Todo>Edit display name / avatar. Install-as-app prompt (PWA).</Todo>
      </div>
    </>
  );
}
