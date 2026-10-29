"use client";

import { useCallback, useSyncExternalStore } from "react";
import { SAMPLE_WISHLIST } from "./sample-data";
import type { Wishlist } from "./types";

// Prototype persistence: the list lives in this browser's localStorage so the
// owner screen and the share page stay in sync (across tabs too). Starts from
// the sample list. Replace with real queries once there's a backend.
const KEY = "wish:list:v1";
const listeners = new Set<() => void>();
let cached: Wishlist | null = null;

function read(): Wishlist {
  if (cached) return cached;
  try {
    const raw = localStorage.getItem(KEY);
    cached = raw ? (JSON.parse(raw) as Wishlist) : SAMPLE_WISHLIST;
  } catch {
    cached = SAMPLE_WISHLIST;
  }
  return cached;
}

function write(next: Wishlist | null) {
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

export function useWishlist() {
  const list = useSyncExternalStore(subscribe, read, () => SAMPLE_WISHLIST);
  const update = useCallback((fn: (list: Wishlist) => Wishlist) => write(fn(read())), []);
  return [list, update] as const;
}

/** Back to the sample list. */
export function resetWishlist() {
  write(null);
}

// crypto.randomUUID needs a secure context, which a phone on the LAN dev URL isn't.
export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
