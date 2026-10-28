import { Sketch } from "@/components/sketch";
import { ButtonLink } from "@/components/ui";

// Welcome (signed out). Paused from the flow for now; reachable at /welcome.
export default function WelcomePage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-10 pt-6">
      <Sketch name="gift-stack" label="Hands passing a stack of wrapped gifts" className="aspect-square w-full" />
      <div className="mt-8 border-t border-ink pt-6">
        <h1 className="font-display text-5xl leading-none">Welcome</h1>
        <p className="mt-3 text-muted">
          One wish list for life. Share it for birthdays, holidays, weddings — any occasion.
        </p>
      </div>
      <div className="mt-auto flex flex-col gap-3 pt-10">
        <ButtonLink href="/signup">Get started</ButtonLink>
        <ButtonLink href="/login" variant="secondary">
          Log in
        </ButtonLink>
      </div>
    </main>
  );
}
