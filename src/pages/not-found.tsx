import { Drawing } from "@/components/drawings";
import { ButtonLink } from "@/components/ui";

// Also shown for revoked or mistyped share links.
export function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 py-16 text-center">
      <title>Nothing here · wish.</title>
      <Drawing name="gift-box" className="w-56" />
      <h1 className="mt-8 font-display text-4xl">Nothing here</h1>
      <p className="mt-2 text-muted">This link may have been changed or turned off.</p>
      <ButtonLink href="/" variant="secondary" className="mt-8">
        Go home
      </ButtonLink>
    </main>
  );
}
