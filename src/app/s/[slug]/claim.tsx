"use client";

import { useState } from "react";
import { ItemRow } from "@/components/item-row";
import { Button, Input } from "@/components/ui";
import type { SharedItem } from "@/lib/types";

// F22: one-line note for first-time givers. TODO: remember dismissal per browser.
export function FirstVisitNote() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <p className="flex items-start justify-between gap-3 rounded-xl bg-paper-2 p-3 text-sm">
      <span>
        Tap <strong>Claim</strong> on a gift so no one doubles up. They won&apos;t see who claimed what.
      </span>
      <button type="button" onClick={() => setOpen(false)} aria-label="Dismiss" className="-m-1 p-1 text-muted">
        ✕
      </button>
    </p>
  );
}

// F8: claim with just a display name; tied to an anonymous browser token so
// the same giver can unclaim. Placeholder only — state is local for now.
export function ClaimableItem({ item }: { item: SharedItem }) {
  const [step, setStep] = useState<"idle" | "naming" | "claimed">("idle");
  const remaining = item.quantity - item.claimed_quantity;

  return (
    <>
      <ItemRow
        item={item}
        trailing={
          <div className="flex shrink-0 flex-col items-end gap-1">
            {step === "claimed" ? (
              <Button variant="secondary" className="min-h-9 px-3" onClick={() => setStep("idle")}>
                Unclaim
              </Button>
            ) : (
              <Button className="min-h-9 px-3" onClick={() => setStep("naming")} disabled={remaining === 0}>
                Claim
              </Button>
            )}
            {item.quantity > 1 && <span className="text-[11px] text-muted">{remaining} left</span>}
            {item.url && (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs underline underline-offset-4">
                Shop
              </a>
            )}
          </div>
        }
      />
      {step === "naming" && (
        <li className="list-none border-b border-line pb-4">
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setStep("claimed");
            }}
          >
            <Input name="giver_name" placeholder="Your name" aria-label="Your name" required autoFocus />
            <Button type="submit" className="shrink-0">
              I&apos;ll get it
            </Button>
          </form>
        </li>
      )}
    </>
  );
}
