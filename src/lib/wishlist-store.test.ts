import { expect, test } from "vitest";
import { SAMPLE_WISHLISTS } from "./sample-data";
import { parseWishlists } from "./wishlist-store";

test("good data comes back unchanged", () => {
  expect(parseWishlists(JSON.stringify(SAMPLE_WISHLISTS))).toEqual({ lists: SAMPLE_WISHLISTS, complete: true });
});

test.each(["nope", "{}", "null"])("unreadable data %s is rejected", (json) => {
  expect(parseWishlists(json)).toBeNull();
});

test("keeps what it can and reports that something was dropped", () => {
  const good = SAMPLE_WISHLISTS[0];
  const result = parseWishlists(
    JSON.stringify([null, { ...good, occasion: "toString", currency: "??", eventDate: "soon", items: [good.items[0], 7] }]),
  );
  expect(result?.complete).toBe(false);
  expect(result?.lists).toEqual([
    { ...good, occasion: "other", currency: "USD", eventDate: null, items: [good.items[0]] },
  ]);
});

test("pictures: older sample wishes gain theirs, removed ones stay removed, outside ones are refused", () => {
  const list = SAMPLE_WISHLISTS[0];
  const { image, ...old } = list.items[0];
  const items = [old, { ...old, image: null }, { ...old, image: "https://example.com/track.png" }];
  const result = parseWishlists(JSON.stringify([{ ...list, items }]));
  expect(result?.lists[0].items.map((i) => i.image)).toEqual([image, null, null]);
});
