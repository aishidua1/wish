import { listTitle } from "@/lib/format";
import type { Wishlist } from "@/lib/types";
import { Sheet } from "./sheet";
import { Button } from "./ui";

/** Confirmation before deleting a list (from the home page or the list itself). */
export function DeleteListSheet({
  list,
  open,
  onClose,
  onDelete,
}: {
  list: Wishlist | undefined;
  open: boolean;
  onClose: () => void;
  onDelete: () => void;
}) {
  const count = list?.items.length ?? 0;
  return (
    <Sheet open={open} onClose={onClose} title="Delete this list?">
      {list && (
        <>
          <p className="mt-2 text-muted">
            &ldquo;{listTitle(list)}&rdquo; and its {count} {count === 1 ? "wish" : "wishes"} will be removed, and its share
            link will stop working.
          </p>
          <div className="mt-5 flex gap-2">
            <Button variant="secondary" className="flex-1" onClick={onClose}>
              Keep it
            </Button>
            <Button className="flex-1" onClick={onDelete}>
              Delete
            </Button>
          </div>
        </>
      )}
    </Sheet>
  );
}
