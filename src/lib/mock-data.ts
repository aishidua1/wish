// Placeholder data so every screen renders before Supabase is wired up.
// Delete this file once the real queries are in.
import type { Hint, Item, Occasion, Profile } from "./types";

const OWNER = "00000000-0000-0000-0000-000000000001";

export const mockProfile: Profile = {
  id: OWNER,
  display_name: "Alex",
  avatar_url: null,
  onboarded_at: null,
};

const base = { owner_id: OWNER, currency: "USD", image_url: null, received_at: null, created_at: "2026-10-01T00:00:00Z" };

export const mockItems: Item[] = [
  { ...base, id: "i1", name: "Ceramic pour-over set", url: "https://example.com/pour-over", price: 48, notes: "The matte white one", priority: "must_have", quantity: 1, position: 0, status: "active" },
  { ...base, id: "i2", name: "A good chef's knife", url: null, price: null, notes: "8-inch, any brand you trust", priority: "must_have", quantity: 1, position: 1, status: "active" },
  { ...base, id: "i3", name: "Linen napkins", url: "https://example.com/napkins", price: 12, notes: null, priority: "would_love", quantity: 6, position: 2, status: "active" },
  { ...base, id: "i4", name: "Concert tickets", url: null, price: null, notes: "Anything at the Greek", priority: "would_love", quantity: 2, position: 3, status: "active" },
  { ...base, id: "i5", name: "Hardcover sketchbook", url: "https://example.com/sketchbook", price: 22, notes: null, priority: "nice_to_have", quantity: 1, position: 4, status: "active" },
  { ...base, id: "i6", name: "Wool throw blanket", url: "https://example.com/throw", price: 95, notes: null, priority: "would_love", quantity: 1, position: 5, status: "received", received_at: "2025-12-25T00:00:00Z" },
];

export const mockOccasions: (Occasion & { item_ids: string[] })[] = [
  { id: "o1", owner_id: OWNER, name: "30th Birthday", type: "birthday", event_date: "2027-03-14", message: "No pressure — your company is the gift!", mode: "both", share_slug: "k3Jd9xQ2mLp0aZ7vR1tY8w", share_enabled: true, surprise_mode: true, created_at: "2026-10-01T00:00:00Z", item_ids: ["i1", "i3", "i5"] },
  { id: "o2", owner_id: OWNER, name: "Holidays 2026", type: "holiday", event_date: "2026-12-25", message: null, mode: "items", share_slug: "Zp4Nq8Wc2Xr6Tb1Hs5Ld3e", share_enabled: true, surprise_mode: true, created_at: "2026-10-10T00:00:00Z", item_ids: ["i1", "i2", "i4"] },
];

export const mockHints: Hint[] = [
  { id: "h1", occasion_id: "o1", kind: "theme", text: "Anything for my coffee setup", link: null, image_url: null, position: 0 },
  { id: "h2", occasion_id: "o1", kind: "size", text: "Sweaters: M · Shoes: 8", link: null, image_url: null, position: 1 },
  { id: "h3", occasion_id: "o1", kind: "color", text: "Cream, black, anything neutral", link: null, image_url: null, position: 2 },
];

export const getItem = (id: string) => mockItems.find((i) => i.id === id);
export const getOccasion = (id: string) => mockOccasions.find((o) => o.id === id);
export const getOccasionBySlug = (slug: string) =>
  mockOccasions.find((o) => o.share_slug === slug && o.share_enabled);
export const itemsFor = (o: { item_ids: string[] }) =>
  mockItems.filter((i) => o.item_ids.includes(i.id));
export const hintsFor = (occasionId: string) =>
  mockHints.filter((h) => h.occasion_id === occasionId);
