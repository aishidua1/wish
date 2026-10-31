"use client";

import { useState } from "react";
import { OccasionPicker } from "@/components/occasion-picker";
import { Button, Field, Input } from "@/components/ui";
import type { OccasionType, Wishlist } from "@/lib/types";
import { newId } from "@/lib/wishlist-store";

// Start a list: a name and an occasion are enough; wishes come next.
export function NewListForm({ onCreate }: { onCreate: (list: Wishlist) => void }) {
  const [occasion, setOccasion] = useState<OccasionType>("birthday");

  return (
    <form
      className="mt-5 flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        onCreate({
          id: newId(),
          slug: newId().slice(-6),
          title: String(data.get("title")).trim(),
          occasion,
          eventDate: String(data.get("date") ?? "") || null,
          currency: "USD",
          items: [],
        });
      }}
    >
      <Field label="Name your list">
        <Input name="title" required placeholder="My birthday" autoComplete="off" />
      </Field>
      <div>
        <p className="mb-1.5 text-sm font-medium">Occasion</p>
        <OccasionPicker value={occasion} onChange={setOccasion} />
      </div>
      <Field label="Date" hint="Optional">
        <Input name="date" type="date" />
      </Field>
      <Button type="submit" className="mt-1">
        Create list
      </Button>
    </form>
  );
}
