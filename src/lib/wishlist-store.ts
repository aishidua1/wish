"use client";

import { useCallback, useSyncExternalStore } from "react";
import { SAMPLE_WISHLISTS } from "./sample-data";
import type { Wishlist } from "./types";

// Prototype persistence: lists live in this browser's localStorage so the
// owner screens and share pages stay in sync (across tabs too). Starts from
// the sample lists. Replace with real queries once there's a backend.
const KEY = "wish:lists:v2";
const listeners = new Set<() => void>();
let cached: Wishlist[] | null = null;

function read(): Wishlist[] {
  if (cached) return cached;
  try {
    const raw = localStorage.getItem(KEY);
    cached = raw ? (JSON.parse(raw) as Wishlist[]) : SAMPLE_WISHLISTS;
  } catch {
    cached = SAMPLE_WISHLISTS;
  }
  return cached;
}

function write(next: Wishlist[] | null) {
  cached = next;
  try {
    if (next) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch {
    // Private mode or blocked storage: keep the change in memory only.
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

/** Back to the sample lists. */
export function resetWishlists() {
  write(null);
}

// crypto.randomUUID needs a secure context, which a phone on the LAN dev URL isn't.
export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
