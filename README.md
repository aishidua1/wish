# wish.

Create and share your perfect wishlist. Next.js (App Router) + Tailwind.

```bash
npm install
npm run dev   # http://localhost:3000
```

This is a frontend prototype: no accounts and no backend. The list starts from the sample data in `src/lib/sample-data.ts` and is saved in the browser's localStorage (`src/lib/wishlist-store.ts`), so the owner screen and the share page stay in sync on one device. "Reset" at the bottom of the list restores the sample.

## Routes

| Route | Screen | Who |
| --- | --- | --- |
| `/` | Your list: name, date, occasion, add/edit wishes, share sheet | owner |
| `/l/[slug]` | Share page: browse, shop, mark as purchased. `noindex` | friends |

The share link is a mock: it only resolves the sample slug and shows the list saved in the current browser.

## Design

- Soft, muted tokens in `src/app/globals.css`: `paper`, `ink`, `muted`, `line`, plus pastels `blush`, `sage`, `sky`, `butter`, `lilac`, `clay`.
- Type: Gloock for display (`font-display`), Host Grotesk for everything else.
- Line art (`src/components/drawings.tsx`): one hand-drawn-style drawing per occasion type (mapped in `src/lib/constants.ts` with an accent color) and faint scattered doodles behind every page.
- Items render as Pinterest-style cards (`src/components/wish-card.tsx`); the tinted tile stands in for a product image.

## Not built yet

- Browse and add items from popular stores
- Real share links and saved lists (needs a backend)
- Product image and price from a pasted link

