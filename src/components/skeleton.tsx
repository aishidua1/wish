import type { ReactNode } from "react";
import { Drawing } from "./drawings";

/** Placeholder while lists load from the browser (and for route loading states). */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="mx-auto flex w-full max-w-xl flex-col gap-3 px-4 pt-6">
      <div className="aspect-[2/1] w-full rounded-3xl bg-paper-2" />
      <div className="h-9 w-2/3 rounded-lg bg-paper-2" />
      <div className="grid grid-cols-2 gap-3">
        <div className="aspect-[4/5] rounded-2xl bg-paper-2" />
        <div className="aspect-square rounded-2xl bg-paper-2" />
      </div>
    </div>
  );
}

/** Shown when a list id or share slug doesn't match any list in this browser. */
export function MissingList({ children }: { children?: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 py-16 text-center">
      <Drawing name="gift-box" className="w-56" />
      <h1 className="mt-8 font-display text-4xl">Nothing here</h1>
      <p className="mt-2 text-muted">This list may have been deleted, or the link was changed.</p>
      {children}
    </main>
  );
}
