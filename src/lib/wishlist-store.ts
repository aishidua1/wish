import { useCallback, useSyncExternalStore } from "react";
import { CURRENCIES, OCCASION_TYPES } from "./constants";
import { SAMPLE_WISHLISTS } from "./sample-data";
import type { OccasionType, WishItem, Wishlist } from "./types";

// Prototype persistence: lists live in this browser's localStorage so the
// owner screens and share pages stay in sync (across tabs too). Starts from
// the sample lists. Replace with real queries once there's a backend.
const KEY = "wish:lists:v2";
/** Untouched copy of saved data we could only partly read, so nothing is lost for good. */
const BACKUP_KEY = `${KEY}:unreadable`;
const listeners = new Set<() => void>();
let cached: Wishlist[] | null = null;
let saveFailed = false;

type Raw = Record<string, unknown>;
const isObject = (v: unknown): v is Raw => typeof v === "object" && v !== null && !Array.isArray(v);
const textOrNull = (v: unknown) => (typeof v === "string" && v ? v : null);

/** Only pictures the app itself saves: shrunk photos and bundled samples. */
function parseImage(raw: Raw) {
  // Saved before wishes had pictures: give the sample wishes theirs.
  if (!("image" in raw)) {
    const samples = SAMPLE_WISHLISTS.flatMap((l) => l.items);
    return samples.find((s) => s.id === raw.id && s.name === raw.name)?.image ?? null;
  }
  const image = textOrNull(raw.image);
  return image && /^(data:image\/|\/samples\/)/.test(image) ? image : null;
}

function parseItem(raw: unknown): WishItem | null {
  if (!isObject(raw) || typeof raw.id !== "string" || typeof raw.name !== "string") return null;
  return {
    id: raw.id,
    name: raw.name,
    url: textOrNull(raw.url),
    price: typeof raw.price === "number" && Number.isFinite(raw.price) ? raw.price : null,
    note: textOrNull(raw.note),
    image: parseImage(raw),
    purchased: raw.purchased === true,
  };
}

function parseList(raw: unknown): Wishlist | null {
  if (!isObject(raw) || typeof raw.id !== "string" || typeof raw.slug !== "string") return null;
  const date = textOrNull(raw.eventDate);
  return {
    id: raw.id,
    slug: raw.slug,
    title: typeof raw.title === "string" ? raw.title : "",
    occasion: Object.hasOwn(OCCASION_TYPES, String(raw.occasion)) ? (raw.occasion as OccasionType) : "other",
    eventDate: date && !Number.isNaN(Date.parse(date)) ? date : null,
    currency: CURRENCIES.find((c) => c === raw.currency) ?? "USD",
    items: Array.isArray(raw.items) ? raw.items.map(parseItem).filter((i) => i !== null) : [],
  };
}

/** Keeps every list and wish it can read. `complete` is false if anything had to be dropped. */
export function parseWishlists(json: string): { lists: Wishlist[]; complete: boolean } | null {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return null;
  }
  if (!Array.isArray(raw)) return null;
  const lists = raw.map(parseList).filter((l) => l !== null);
  const countItems = (ls: unknown[]) =>
    ls.reduce<number>((n, l) => n + (isObject(l) && Array.isArray(l.items) ? l.items.length : 0), 0);
  return {
    lists,
    complete: lists.length === raw.length && countItems(raw) === lists.reduce((n, l) => n + l.items.length, 0),
  };
}

function read(): Wishlist[] {
  if (cached) return cached;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? parseWishlists(raw) : null;
    cached = parsed?.lists ?? SAMPLE_WISHLISTS;
    if (raw && !parsed?.complete) localStorage.setItem(BACKUP_KEY, raw);
  } catch {
    cached ??= SAMPLE_WISHLISTS;
  }
  return cached;
}

function write(next: Wishlist[] | null) {
  cached = next;
  try {
    if (next) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
    saveFailed = false;
  } catch {
    // Private mode, blocked or full storage: keep the change in memory and warn (see SaveWarning).
    saveFailed = true;
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cached = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * All lists. `null` on the server and during hydration, since the data only
 * exists in the browser; render a skeleton until it arrives.
 */
export function useWishlists() {
  const lists = useSyncExternalStore(subscribe, read, () => null);
  const update = useCallback((fn: (lists: Wishlist[]) => Wishlist[]) => write(fn(read())), []);
  return [lists, update] as const;
}

/** One list by owner id or share slug: `null` while loading, `undefined` if it doesn't exist. */
export function useWishlist(key: { id: string } | { slug: string }) {
  const [lists, update] = useWishlists();
  const list =
    lists === null ? null : lists.find((l) => ("id" in key ? l.id === key.id : l.slug === key.slug));
  const id = list?.id;
  const updateList = useCallback(
    (fn: (list: Wishlist) => Wishlist) => update((ls) => ls.map((l) => (l.id === id ? fn(l) : l))),
    [update, id],
  );
  return [list, updateList] as const;
}

/** True when the last change couldn't be saved and only exists until the page closes. */
export const useSaveFailed = () => useSyncExternalStore(subscribe, () => saveFailed);

/** Back to the sample lists. */
export function resetWishlists() {
  write(null);
}

// crypto.randomUUID needs a secure context, which a phone on the LAN dev URL isn't.
export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
