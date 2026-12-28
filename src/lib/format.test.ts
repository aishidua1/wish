import { expect, test } from "vitest";
import { normalizeUrl } from "./format";

test.each([
  ["amazon.com/dp/1", "https://amazon.com/dp/1"],
  ["  http://etsy.com/x ", "http://etsy.com/x"],
  ["HTTPS://etsy.com/x?a=1", "https://etsy.com/x?a=1"],
  ["", null],
  [null, null],
  ["not a link", null],
  ["javascript:alert(1)", null],
  ["mailto:a@b.com", null],
  ["ftp://b.com", null],
])("normalizeUrl(%j) is %j", (input, expected) => {
  expect(normalizeUrl(input)).toBe(expected);
});
