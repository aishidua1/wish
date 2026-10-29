"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

/** Bottom sheet built on <dialog>, so focus trapping and Esc come for free. Tap the backdrop to close. */
export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="inset-x-0 top-auto bottom-0 mx-auto mb-0 max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-paper p-0 text-ink backdrop:bg-ink/30"
    >
      <div className="px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3">
        <div aria-hidden className="mx-auto mb-4 h-1 w-10 rounded-full bg-line-strong" />
        <h2 id={titleId} className="font-display text-3xl">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
