import type { DrawingName } from "@/components/drawings";
import type { OccasionType } from "./types";

/**
 * Each occasion type gets its own line drawing (cake for birthdays, ornaments
 * for the holidays, champagne for weddings…) and a soft accent behind the
 * list header. Drawings live in src/components/drawings.tsx.
 */
export const OCCASION_TYPES: Record<OccasionType, { label: string; drawing: DrawingName; accent: string }> = {
  birthday: { label: "Birthday", drawing: "birthday-cake", accent: "bg-blush" },
  holiday: { label: "Holiday", drawing: "holiday-ornaments", accent: "bg-sage" },
  wedding: { label: "Wedding", drawing: "wedding-champagne", accent: "bg-butter" },
  graduation: { label: "Graduation", drawing: "graduation", accent: "bg-sky" },
  baby: { label: "Baby", drawing: "baby", accent: "bg-lilac" },
  other: { label: "Other", drawing: "gift-box", accent: "bg-clay" },
};

/** Card tints and shapes for the Pinterest-style grid. Full class names so Tailwind picks them up. */
export const TINTS = ["bg-blush", "bg-sage", "bg-sky", "bg-butter", "bg-lilac", "bg-clay"] as const;
export const TILE_RATIOS = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[5/4]"] as const;
