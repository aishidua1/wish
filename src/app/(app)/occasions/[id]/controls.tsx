"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui";

export function ShareCard({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  const path = `/s/${slug}`;

  async function copy() {
    await navigator.clipboard.writeText(`${window.location.origin}${path}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section aria-labelledby="share-heading" className="rounded-2xl border border-ink p-4">
      <h2 id="share-heading" className="text-sm font-medium">
        Share link
      </h2>
      <Link href={path} className="mt-1 block truncate font-mono text-xs text-muted underline underline-offset-4">
        {path}
      </Link>
      <div className="mt-3 flex gap-2">
        <Button onClick={copy} className="flex-1">
          <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
        </Button>
        {/* F6: revoking/regenerating kills the old slug instantly. */}
        <Button variant="secondary" className="px-4">
          New link
        </Button>
      </div>
    </section>
  );
}

// F9 / spoiler toggle: on by default; turning it off needs a confirmation.
export function SurpriseToggle({ initial }: { initial: boolean }) {
  const [on, setOn] = useState(initial);
  const [confirming, setConfirming] = useState(false);

  return (
    <section className="rounded-2xl bg-paper-2 p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-medium">Surprise mode</h2>
          <p className="text-xs text-muted">
            {on ? "On — you won't see what's been claimed." : "Off — you can see what's covered."}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Surprise mode"
          onClick={() => (on ? setConfirming(true) : setOn(true))}
          className={`relative h-7 w-12 shrink-0 rounded-full border border-ink transition-colors ${on ? "bg-ink" : "bg-paper"}`}
        >
          <span
            className={`absolute top-0.5 size-5.5 rounded-full border border-ink transition-all ${on ? "left-[calc(100%-1.5rem)] bg-paper" : "left-0.5 bg-ink"}`}
          />
        </button>
      </div>
      {confirming && (
        <div role="alertdialog" aria-label="Turn off surprise mode?" className="mt-3 border-t border-line pt-3">
          <p className="text-sm">Turn off surprise mode? You&apos;ll see which gifts have been claimed.</p>
          <div className="mt-3 flex gap-2">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => {
                setOn(false);
                setConfirming(false);
              }}
            >
              Show me
            </Button>
            <Button className="flex-1" onClick={() => setConfirming(false)}>
              Keep it a surprise
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
