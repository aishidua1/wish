# wish.

Create and share your perfect wishlist. Next.js (App Router) + Tailwind.

```bash
npm install
npm run dev   # http://localhost:3000
```

This is a frontend prototype: no accounts and no backend. Lists start from the sample data in `src/lib/sample-data.ts` and are saved in the browser's localStorage (`src/lib/wishlist-store.ts`), so the owner screens and share pages stay in sync on one device. "Reset" on the home page restores the samples.

## Routes

| Route | Screen | Who |
| --- | --- | --- |
| `/` | Your lists: one card per list, share, create a new list | owner |
| `/lists/[id]` | One list: name, date, occasion, add/edit wishes, share, delete | owner |
| `/l/[slug]` | Share page: browse, shop, mark as purchased. `noindex` | friends |

Share links are mocks: they only resolve lists saved in the current browser.

## Design

- Soft, muted tokens in `src/app/globals.css`: `paper`, `ink`, `muted`, `line`, plus pastels `blush`, `sage`, `sky`, `butter`, `lilac`, `clay`.
- Type: Gloock for display (`font-display`), Host Grotesk for everything else.
- Line art (`src/components/drawings.tsx`): one hand-drawn-style drawing per occasion type (mapped in `src/lib/constants.ts` with an accent color) and faint scattered doodles behind every page.
- Items render as Pinterest-style cards (`src/components/wish-card.tsx`); the tinted tile stands in for a product image.

## Not built yet

- Browse and add items from popular stores
- Real share links and saved lists (needs a backend)
- Product image and price from a pasted link

