// Prototype data model. No accounts or backend yet: one list lives in the
// browser (see wishlist-store.ts) and is shared by a mock link.

export type OccasionType =
  | "birthday"
  | "holiday"
  | "wedding"
  | "graduation"
  | "baby"
  | "other";

export interface WishItem {
  id: string;
  name: string;
  url: string | null;
  price: number | null;
  note: string | null;
  /** Set by a friend on the share page so no one doubles up. */
  purchased: boolean;
}

export interface Wishlist {
  slug: string;
  ownerName: string;
  title: string;
  occasion: OccasionType;
  eventDate: string | null;
  currency: string;
  items: WishItem[];
}
