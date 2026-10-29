// Hard-coded starting list for the prototype ("Start Here" in the reframe).
// Delete once lists come from a backend.
import type { Wishlist } from "./types";

export const SAMPLE_WISHLIST: Wishlist = {
  slug: "k3Jd9x",
  ownerName: "Maya",
  title: "Maya's 30th",
  occasion: "birthday",
  eventDate: "2027-03-14",
  currency: "USD",
  items: [
    { id: "i1", name: "Matte ceramic pour-over set", url: "https://www.uncommongoods.com", price: 48, note: "The cream one", purchased: false },
    { id: "i2", name: "Linen napkins, set of 4", url: "https://www.etsy.com", price: 32, note: null, purchased: false },
    { id: "i3", name: "Concert tickets at the Greek", url: null, price: null, note: "Any show this summer", purchased: false },
    { id: "i4", name: "Hardcover sketchbook", url: "https://www.moleskine.com", price: 22, note: "Large, plain pages", purchased: true },
    { id: "i5", name: "Wool throw blanket", url: "https://www.westelm.com", price: 95, note: null, purchased: false },
    { id: "i6", name: "Silk scrunchies", url: "https://www.etsy.com", price: 18, note: "Neutrals", purchased: false },
  ],
};
