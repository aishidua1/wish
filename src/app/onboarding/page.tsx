"use client";

import Link from "next/link";
import { useState } from "react";
import { Sketch } from "@/components/sketch";
import { Button, ButtonLink } from "@/components/ui";

// F22 · Quick onboarding: 4 skippable screens shown on first sign-in.
const steps = [
  {
    sketch: "onboarding-add",
    title: "Add a wish",
    body: "Paste a link from any store and we fill in the details. No link? Just type what you want.",
  },
  {
    sketch: "onboarding-occasion",
    title: "Make an occasion",
    body: "Birthday, holidays, a wedding. Pick which wishes to include — your list stays the same underneath.",
  },
  {
    sketch: "onboarding-share",
    title: "Share one link",
    body: "Text it to friends and family. They don't need an account to see it or claim a gift.",
  },
  {
    sketch: "onboarding-surprise",
    title: "Keep the surprise",
    body: "You never see who claimed what. Or share hints instead of a list and let them surprise you.",
  },
];

export default function OnboardingPage() {
  const [i, setI] = useState(0);
  const step = steps[i];
  const last = i === steps.length - 1;

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-10 pt-4">
      <div className="flex justify-end">
        <Link href="/home" className="inline-flex min-h-11 items-center text-sm text-muted hover:text-ink">
          Skip
        </Link>
      </div>

      <Sketch name={step.sketch} className="mt-2 aspect-square w-full" />

      <section aria-live="polite" className="mt-8">
        <p className="text-xs uppercase tracking-widest text-muted">
          Step {i + 1} of {steps.length}
        </p>
        <h1 className="mt-1 font-display text-4xl">{step.title}</h1>
        <p className="mt-3 text-muted">{step.body}</p>
      </section>

      <div className="mt-auto flex items-center justify-between gap-4 pt-10">
        <ol className="flex gap-1.5" aria-label="Progress">
          {steps.map((s, n) => (
            <li
              key={s.title}
              aria-current={n === i ? "step" : undefined}
              className={`h-1.5 rounded-full transition-all ${n === i ? "w-6 bg-ink" : "w-1.5 bg-line-strong"}`}
            />
          ))}
        </ol>
        {last ? (
          <ButtonLink href="/home">Start my list</ButtonLink>
        ) : (
          <Button onClick={() => setI(i + 1)}>Next</Button>
        )}
      </div>
    </main>
  );
}
