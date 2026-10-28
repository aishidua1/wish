import { Sketch } from "@/components/sketch";
import { ButtonLink } from "@/components/ui";

// Also shown for revoked or mistyped share links.
export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 py-16 text-center">
      <Sketch name="empty-gift-box" className="aspect-[3/2] w-full" />
      <h1 className="mt-8 font-display text-4xl">Nothing here</h1>
      <p className="mt-2 text-muted">This link may have been changed or turned off by its owner.</p>
      <ButtonLink href="/" variant="secondary" className="mt-8">
        Go home
      </ButtonLink>
    </main>
  );
}
