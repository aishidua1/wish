import type { HintKind, OccasionType, Priority } from "./types";

export const PRIORITIES: { value: Priority; label: string; rank: 1 | 2 | 3 }[] = [
  { value: "must_have", label: "Must have", rank: 3 },
  { value: "would_love", label: "Would love", rank: 2 },
  { value: "nice_to_have", label: "Nice to have", rank: 1 },
];

export const priorityMeta = (p: Priority) =>
  PRIORITIES.find((x) => x.value === p)!;

/**
 * Each occasion type gets its own line drawing (inspo: party hat / cake for
 * birthdays, gift box / ornaments for the holidays, champagne for weddings).
 * `sketch` names the slot; the drawings themselves are not in yet.
 */
export const OCCASION_TYPES: Record<OccasionType, { label: string; sketch: string }> = {
  birthday: { label: "Birthday", sketch: "birthday-cake" },
  holiday: { label: "Holiday", sketch: "holiday-ornaments" },
  wedding: { label: "Wedding", sketch: "wedding-champagne" },
  baby: { label: "Baby", sketch: "baby" },
  graduation: { label: "Graduation", sketch: "graduation" },
  other: { label: "Other", sketch: "gift-box" },
};

export const HINT_KINDS: Record<HintKind, string> = {
  interest: "Interest",
  size: "Size",
  brand: "Favorite brand",
  color: "Favorite color",
  theme: "Open-ended theme",
  link: "Inspiration link",
};
