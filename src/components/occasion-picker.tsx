import { OCCASION_TYPES } from "@/lib/constants";
import type { OccasionType } from "@/lib/types";

/** Horizontally scrolling occasion chips (radio group). */
export function OccasionPicker({
  value,
  onChange,
  className = "",
}: {
  value: OccasionType;
  onChange: (value: OccasionType) => void;
  className?: string;
}) {
  return (
    // min-w-0: fieldsets default to min-content width, which would stretch the page instead of scrolling the chips.
    <fieldset className={`min-w-0 ${className}`}>
      <legend className="sr-only">Occasion</legend>
      {/* relative: keeps the visually hidden radios inside the scroller so they can't widen the page. */}
      <div className="relative -mx-4 -my-1 flex gap-2 overflow-x-auto px-4 py-1">
        {(Object.entries(OCCASION_TYPES) as [OccasionType, (typeof OCCASION_TYPES)[OccasionType]][]).map(
          ([type, o]) => (
            <label
              key={type}
              className="flex min-h-10 shrink-0 cursor-pointer items-center rounded-full border border-line-strong px-4 text-sm transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
            >
              <input
                type="radio"
                name="occasion"
                value={type}
                checked={value === type}
                onChange={() => onChange(type)}
                className="sr-only"
              />
              {o.label}
            </label>
          ),
        )}
      </div>
    </fieldset>
  );
}
