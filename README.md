# wish.

Create and share your perfect wishlist. Vite + React + React Router + Tailwind.

```bash
npm install
npm run dev       # http://localhost:5173 (this computer only)
npm run dev:phone # also on your Wi-Fi, for testing on a phone; use on trusted networks only
npm test          # unit and screen tests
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
| `/l/:slug?preview=1` | The share page with purchases hidden | owner |

Share links are mocks: they only resolve lists saved in the current browser.

**Deploying:** it's a static single-page app. The host must serve `index.html` for every path so deep links like `/l/abc123` work (Netlify: `/* /index.html 200` in `public/_redirects`; Vercel: a rewrite of `/(.*)` to `/index.html`).

## Design

- Soft, muted tokens in `src/index.css`: `paper`, `ink`, `muted`, `line`, plus pastels `blush`, `sage`, `sky`, `butter`, `lilac`, `clay`.
- Type: Gloock for display (`font-display`), Host Grotesk for everything else. Loaded from Google Fonts in `index.html`.
- Line art (`src/components/drawings.tsx`): one hand-drawn-style drawing per occasion type (mapped in `src/lib/constants.ts` with an accent color) and faint scattered doodles behind every page.
- Wishes render as list rows with a small picture (`src/components/wish-row.tsx`): the owner's photo, shrunk and saved in the browser (`src/lib/photo.ts`), or the wish's initial on a tint. Sample pictures are drawings in `public/samples/`.

## Not built yet

- Browse and add items from popular stores
- Real share links and saved lists (needs a backend)
- Product image and price filled in from a pasted link (needs a backend; photos are added by hand for now)

