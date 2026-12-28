// Hard-coded starting lists for the prototype ("Start Here" in the reframe).
// Delete once lists come from a backend.
import type { Wishlist } from "./types";

export const SAMPLE_WISHLISTS: Wishlist[] = [
  {
    id: "l1",
    slug: "k3Jd9x",
    title: "Maya's 30th",
    occasion: "birthday",
    eventDate: "2027-03-14",
    currency: "USD",
    items: [
      { id: "i1", name: "Matte ceramic pour-over set", url: "https://www.uncommongoods.com", price: 48, note: "The cream one", image: "/samples/pour-over.svg", purchased: false },
      { id: "i2", name: "Linen napkins, set of 4", url: "https://www.etsy.com", price: 32, note: null, image: "/samples/napkins.svg", purchased: false },
      { id: "i3", name: "Concert tickets at the Greek", url: null, price: null, note: "Any show this summer", image: "/samples/tickets.svg", purchased: false },
      { id: "i4", name: "Hardcover sketchbook", url: "https://www.moleskine.com", price: 22, note: "Large, plain pages", image: "/samples/sketchbook.svg", purchased: true },
      { id: "i5", name: "Wool throw blanket", url: "https://www.westelm.com", price: 95, note: null, image: "/samples/blanket.svg", purchased: false },
      { id: "i6", name: "Silk scrunchies", url: "https://www.etsy.com", price: 18, note: "Neutrals", image: "/samples/scrunchies.svg", purchased: false },
    ],
  },
  {
    id: "l2",
    slug: "Zp4Nq8",
    title: "Holidays 2026",
    occasion: "holiday",
    eventDate: "2026-12-25",
    currency: "USD",
    items: [
      { id: "i7", name: "Cashmere beanie", url: "https://www.everlane.com", price: 58, note: "Oatmeal or grey", image: "/samples/beanie.svg", purchased: false },
      { id: "i8", name: "Pasta maker", url: "https://www.williams-sonoma.com", price: 80, note: null, image: "/samples/pasta-maker.svg", purchased: false },
      { id: "i9", name: "A puzzle for snow days", url: null, price: null, note: "1000 pieces, nothing too dark", image: "/samples/puzzle.svg", purchased: false },
    ],
  },
];
