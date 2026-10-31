# wish.

Create and share your perfect wishlist. Vite + React + React Router + Tailwind.

```bash
npm install
npm run dev       # http://localhost:5173 (also on your LAN, for testing on a phone)
npm run build     # type-check, then build to dist/
npm run preview   # serve the built app
```

Routes are defined in `src/App.tsx`; screens live in `src/pages/`.

This is a frontend prototype: no accounts and no backend. Lists start from the sample data in `src/lib/sample-data.ts` and are saved in the browser's localStorage (`src/lib/wishlist-store.ts`), so the owner screens and share pages stay in sync on one device. "Reset" on the home page restores the samples.

## Routes

| Route | Screen | Who |
| --- | --- | --- |
| `/` | Your lists: one card per list, share, create a new list | owner |
| `/lists/:id` | One list: name, date, occasion, add/edit wishes, share, delete | owner |
| `/l/:slug` | Share page: browse, shop, mark as purchased. `noindex` | friends |

Share links are mocks: they only resolve lists saved in the current browser.

**Deploying:** it's a static single-page app. The host must serve `index.html` for every path so deep links like `/l/abc123` work (Netlify: `/* /index.html 200` in `public/_redirects`; Vercel: a rewrite of `/(.*)` to `/index.html`).

## Design

- Soft, muted tokens in `src/index.css`: `paper`, `ink`, `muted`, `line`, plus pastels `blush`, `sage`, `sky`, `butter`, `lilac`, `clay`.
- Type: Gloock for display (`font-display`), Host Grotesk for everything else. Loaded from Google Fonts in `index.html`.
- Line art (`src/components/drawings.tsx`): one hand-drawn-style drawing per occasion type (mapped in `src/lib/constants.ts` with an accent color) and faint scattered doodles behind every page.
- Items render as Pinterest-style cards (`src/components/wish-card.tsx`); the tinted tile stands in for a product image.

## Not built yet

- Browse and add items from popular stores
- Real share links and saved lists (needs a backend)
- Product image and price from a pasted link

