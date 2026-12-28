import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { App } from "./App";
import { resetWishlists } from "./lib/wishlist-store";

const KEY = "wish:lists:v2";
const saved = () => JSON.parse(localStorage.getItem(KEY) ?? "null");
const button = (name: string | RegExp) => screen.getByRole("button", { name });

function open(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  return userEvent.setup();
}

beforeEach(() => resetWishlists());
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("create a list, then add a wish with a bare link", async () => {
  const user = open("/");
  await user.click(button(/New list/));
  await user.type(screen.getByLabelText("Name your list"), "Housewarming");
  await user.selectOptions(screen.getByLabelText("Currency"), "EUR");
  await user.click(button("Create list"));
  await user.click(button(/Add a wish/));
  await user.type(screen.getByLabelText(/^Link/), "shop.com/lamp");
  await user.type(screen.getByLabelText("What is it?"), "Lamp");
  // No price: happy-dom wrongly rejects valid prices (it computes 20 % 0.01 in floating point).
  await user.click(button("Add to my list"));
  expect(saved()[0]).toMatchObject({
    title: "Housewarming",
    currency: "EUR",
    items: [{ name: "Lamp", url: "https://shop.com/lamp" }],
  });
});

test("a bad link blocks saving", async () => {
  const user = open("/lists/l1");
  await user.click(button(/Add a wish/));
  const link = screen.getByLabelText<HTMLInputElement>(/^Link/);
  await user.type(link, "not a link");
  expect(link.checkValidity()).toBe(false);
  await user.clear(link);
  expect(link.checkValidity()).toBe(true);
});

test("removing a wish can be undone, back in its place", async () => {
  const user = open("/lists/l1");
  await user.click(button(/^Edit Linen napkins/));
  await user.click(button("Remove from list"));
  expect(saved()[0].items).toHaveLength(5);
  await user.click(button("Undo"));
  expect(saved()[0].items[1].name).toBe("Linen napkins, set of 4");
});

test("closing a half-filled form asks first and keeps the text", async () => {
  const user = open("/lists/l1");
  await user.click(button(/Add a wish/));
  const name = screen.getByLabelText<HTMLInputElement>("What is it?");
  await user.type(name, "Lamp");
  await user.click(name.closest("dialog")!);
  await user.click(button("Keep editing"));
  expect(name.value).toBe("Lamp");
  await user.click(name.closest("dialog")!);
  await user.click(button("Discard"));
  await waitFor(() => expect(name.isConnected).toBe(false));
});

test("the occasion choices stay hidden until asked for", async () => {
  const user = open("/lists/l1");
  expect(screen.queryByRole("radio")).toBeNull();
  await user.click(button("Wrong event?"));
  await user.click(screen.getByRole("radio", { name: "Wedding" }));
  expect(saved()[0].occasion).toBe("wedding");
  await user.click(button("Done"));
  expect(screen.queryByRole("radio")).toBeNull();
});

test("editing a wish keeps its picture, and removing the picture sticks", async () => {
  const user = open("/lists/l1");
  await user.click(button(/^Edit Concert tickets/));
  await user.click(button("Save changes"));
  expect(saved()[0].items[2].image).toBe("/samples/tickets.svg");
  await user.click(button(/^Edit Concert tickets/));
  await user.click(button("Remove"));
  await user.click(button("Save changes"));
  expect(saved()[0].items[2].image).toBeNull();
});

test("reset asks before replacing lists", async () => {
  const user = open("/");
  await user.click(button("Delete Holidays 2026"));
  await user.click(button("Delete"));
  expect(saved()).toHaveLength(1);
  await user.click(button("Reset"));
  expect(saved()).toHaveLength(1);
  const sheet = screen.getByText("Reset everything?").closest("dialog")!;
  await user.click(within(sheet).getByRole("button", { name: "Reset" }));
  expect(saved()).toBeNull();
});

test("a friend can claim a gift, still shop for it, and undo", async () => {
  const user = open("/l/k3Jd9x");
  await user.click(button("I'll get this: Wool throw blanket"));
  expect(saved()[0].items[4].purchased).toBe(true);
  expect(screen.getByRole("link", { name: "Shop: Wool throw blanket" })).toBeTruthy();
  await user.click(button("Undo: Wool throw blanket"));
  expect(saved()[0].items[4].purchased).toBe(false);
});

test("the owner's preview hides purchases and can't claim", () => {
  open("/l/k3Jd9x?preview=1");
  expect(screen.queryByText(/✓ Purchased/)).toBeNull();
  expect(button("I'll get this: Hardcover sketchbook")).toHaveProperty("disabled", true);
});

test("warns when changes can't be saved", async () => {
  const user = open("/lists/l1");
  vi.stubGlobal("localStorage", {
    getItem: () => null,
    setItem: () => {
      throw new Error("full");
    },
  });
  await user.type(screen.getByLabelText("List name"), "!");
  expect(screen.getByRole("alert").textContent).toContain("couldn't be saved");
});
