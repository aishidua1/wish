import { useRef, useState } from "react";
import { Button, ButtonLink, inputClass } from "@/components/ui";

// Mock share link: it opens the friend view of this browser's list, so it
// works on this device (and shows how sharing will feel) but isn't a real
// public URL until there's a backend.
export function ShareSheetBody({ slug, title }: { slug: string; title: string }) {
  const path = `/l/${slug}`;
  // Preview hides purchases, so checking your own list doesn't spoil the surprise.
  const previewPath = `${path}?preview=1`;
  const url = typeof window === "undefined" ? path : `${window.location.origin}${path}`;
  const field = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<string | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Copied");
    } catch {
      // Clipboard needs a secure context (not the LAN dev URL); select instead.
      field.current?.select();
      setStatus("Selected. Press and hold to copy");
    }
  }

  async function share() {
    try {
      await navigator.share({ title, text: `My wish list: ${title}`, url });
    } catch {
      // Dismissed, or not supported here.
    }
  }

  return (
    <div className="mt-2">
      <p className="text-muted">Send this link to friends and family. They don&apos;t need an account.</p>
      <input
        ref={field}
        readOnly
        value={url}
        aria-label="Share link"
        onFocus={(e) => e.currentTarget.select()}
        className={`${inputClass} mt-4 bg-paper-2 font-mono text-sm`}
      />
      <p aria-live="polite" className="mt-1 min-h-5 text-xs text-muted">
        {status}
      </p>
      <div className="mt-2 flex gap-2">
        <Button onClick={copy} className="flex-1">
          Copy link
        </Button>
        {typeof navigator !== "undefined" && "share" in navigator && (
          <Button variant="secondary" onClick={share} className="flex-1">
            Share…
          </Button>
        )}
      </div>
      <ButtonLink href={previewPath} variant="ghost" className="mt-2 w-full">
        Preview as a friend
      </ButtonLink>
      <p className="mt-4 text-center text-xs text-muted">Prototype: the link opens the list saved on this device.</p>
    </div>
  );
}
