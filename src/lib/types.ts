// App-side types. Mirrors supabase/migrations/0001_initial_schema.sql —
// keep the two in sync (or replace with `supabase gen types` once wired up).

export type Priority = "must_have" | "would_love" | "nice_to_have";
export type ItemStatus = "active" | "received";
export type OccasionType =
  | "birthday"
  | "holiday"
  | "wedding"
  | "baby"
  | "graduation"
  | "other";
export type OccasionMode = "items" | "hints" | "both";
export type HintKind = "interest" | "size" | "brand" | "color" | "theme" | "link";

export interface Profile {
  id: string;
  display_name: string;
  avatar_url: string | null;
  onboarded_at: string | null;
}

export interface Item {
  id: string;
  owner_id: string;
  name: string;
  url: string | null;
  price: number | null;
  currency: string;
  notes: string | null;
  image_url: string | null;
  priority: Priority;
  quantity: number;
  position: number;
  status: ItemStatus;
  received_at: string | null;
  created_at: string;
}

export interface Occasion {
  id: string;
  owner_id: string;
  name: string;
  type: OccasionType;
  event_date: string | null;
  message: string | null;
  mode: OccasionMode;
  share_slug: string;
  share_enabled: boolean;
  surprise_mode: boolean;
  created_at: string;
}

export interface Hint {
  id: string;
  occasion_id: string;
  kind: HintKind;
  text: string;
  link: string | null;
  image_url: string | null;
  position: number;
}

/** What a giver sees on the public share page — never sent to the owner. */
export interface SharedItem extends Item {
  claimed_quantity: number;
}
