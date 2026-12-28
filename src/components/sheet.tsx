import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Button } from "./ui";

/**
 * Centered modal built on <dialog>, so focus trapping and Esc come for free. Tap
 * the backdrop to close. With `guardUnsaved`, closing after typing asks first.
 */
export function Sheet({
  open,
  onClose,
  title,
  guardUnsaved = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  guardUnsaved?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const dirty = useRef(false);
  const [confirming, setConfirming] = useState(false);

  function requestClose() {
    if (guardUnsaved && dirty.current) setConfirming(true);
    else onClose();
  }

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
      onClose={() => {
        dirty.current = false;
        setConfirming(false);
        onClose();
      }}
      onCancel={(e) => {
        // Closing a file picker inside the sheet also sends a cancel event up here.
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => e.target === e.currentTarget && requestClose()}
      onInput={() => {
        dirty.current = true;
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-paper p-0 text-ink backdrop:bg-ink/30"
    >
      <div className="px-4 py-6">
        <h2 id={titleId} className="font-display text-3xl">
          {confirming ? "Discard changes?" : title}
        </h2>
        {confirming && (
          <>
            <p className="mt-2 text-muted">What you typed hasn&apos;t been saved.</p>
            <div className="mt-5 flex gap-2">
              <Button autoFocus className="flex-1" onClick={() => setConfirming(false)}>
                Keep editing
              </Button>
              <Button variant="secondary" className="flex-1" onClick={onClose}>
                Discard
              </Button>
            </div>
          </>
        )}
        {/* Hidden, not unmounted, so "Keep editing" brings back what was typed. */}
        <div hidden={confirming}>{children}</div>
      </div>
    </dialog>
  );
}
