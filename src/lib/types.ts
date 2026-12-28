// Prototype data model. No accounts or backend yet: lists live in the
// browser (see wishlist-store.ts) and are shared by mock links.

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
  /** Small picture: a data URL from the owner's photo, or a bundled sample. */
  image: string | null;
  /** Set by a friend on the share page so no one doubles up. */
  purchased: boolean;
}

export interface Wishlist {
  id: string;
  /** Public share link id, separate from `id` so the owner URL isn't the share URL. */
  slug: string;
  title: string;
  occasion: OccasionType;
  eventDate: string | null;
  currency: string;
  items: WishItem[];
}
