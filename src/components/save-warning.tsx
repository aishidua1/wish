import { useSaveFailed } from "@/lib/wishlist-store";

/** Shown while changes can't be written to this browser's storage. */
export function SaveWarning() {
  const failed = useSaveFailed();
  return (
    <div role="alert">
      {failed && (
        <p className="border-b border-line-strong bg-butter px-4 py-3 text-center text-sm">
          Your latest changes couldn&apos;t be saved in this browser. They&apos;ll be lost when you close this page.
        </p>
      )}
    </div>
  );
}
