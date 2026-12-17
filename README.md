# Marrow Supply — sample e-commerce storefront

A self-contained sample shop: six products, sale and new badges, ratings, a
working cart drawer with quantities and a free-shipping threshold, plus
material filters and a newsletter form. It is a **portfolio template** — the
shop is fictional and no payment is taken.

- Sector: E-commerce / small-batch goods
- Stack: Next.js 16 (App Router, static export) + React 19.3, Tailwind CSS 4 + shadcn/ui, Motion + Magic UI-style marquee and number ticker. No webfonts, no CDN; local WebP product photography.
- Run: `npm install` then `npm run dev` at <http://localhost:3000/marrow-supply/>.
- Build: `npm run build` exports the static site to `out/`, then publishes it to this folder's root for GitHub Pages.
- Source: `app/` (App Router entry) and `app/src/` (components, data, styles, images); shared UI in `components/` and `lib/`.

## The brand, as written

| Item | Value |
| --- | --- |
| Name | Marrow Supply |
| One-liner | Small-batch goods for the everyday table. |
| Audience | Homeware buyers aged 28–50 who care where things are made; 12 UK stockists, 3 in Europe. |
| Tone | Plain, warm, specific about materials. No "curated" or "elevated". |
| Palette | Paper `#F7F2E8`, ink `#221D18`, clay `#A8502F`, moss `#5B6B4F` |
| Type | Iowan Old Style / Palatino display; system sans for UI, monospace for prices |
| Shape | 2px radii — nearly square, like print |

### Screen inventory

1. **Announcement bar** — offer and code in a scrolling marquee; pauses on hover and becomes static under reduced motion.
2. **Header** — wordmark, shop nav, search, cart with live count.
3. **Hero** — collection statement, one photographic still life, three service promises.
4. **Collection** — six products, filters (All / Table / Textiles / Glass), add to bag.
5. **Workshop** — the making story, facts list: six workshops, FSC oak, paper packaging, free repairs.
6. **Reviews** — three verified-buyer quotes.
7. **Journal** — three making notes with read times.
8. **Signup / stockists** — letter signup with validation.
9. **Cart drawer** — quantities, remove, subtotal, free-shipping nudge, focus trapped while open.

### Sample data

| Product | Material | Price | Note |
| --- | --- | --- | --- |
| Cedar Tray | Table | $48 | was $60 |
| Linen Throw | Textiles | $129 | New |
| Stone Carafe | Glass | $36 | was $45 |
| Oak Serving Board | Table | $64 | New |
| Wool Cushion | Textiles | $58 | was $72 |
| Smoked Tumblers (set of two) | Glass | $44 | — |

Free shipping threshold: $60. Founding year 2018, Somerset (Bruton).

## Next.js structure

| File | Role |
| --- | --- |
| `app/layout.jsx` | Root layout, metadata, favicon, motion boot script and global CSS import. |
| `app/page.jsx` | Renders the Marrow Supply app. |
| `app/src/App.jsx` | Client state: cart, drawer, filters, search, menu, toast and signup. |
| `app/src/components/ProductCard.jsx` | Product card with gentle pointer tilt and spotlight. |
| `app/src/components/CartDrawer.jsx` | Animated cart drawer with focus trap, Escape close and focus return. |
| `app/src/components/Reveal.jsx` | IntersectionObserver scroll reveals. |
| `app/src/content.js` | Product, journal and image data. |
| `app/src/styles.css` | Existing shop styles plus Tailwind 4 theme tokens and motion states. |
| `components/ui/` | shadcn/ui Button and Input, plus the Motion-wrapped button. |
| `components/magicui/` | Marquee and NumberTicker components. |
| `next.config.mjs` | Static export, `/marrow-supply` base path and unoptimized images. |
| `scripts/publish.mjs` | Copies the exported files from `out/` to the repo root. |

## Motion

The shop uses Motion for springy button feedback, gentle product-card tilt and
spotlight, the animated cart drawer, and the subtotal/free-shipping number
tickers. CSS motion adds the announcement marquee, warm floating background
shapes, hero entrance, clip-path workshop reveal, slide-in section reveals and
mobile-menu entry. `prefers-reduced-motion` removes all of it: the marquee is
static, the drawer appears without motion, and tickers show final values.

## What to show it for

Pitch this at independent retailers: it demonstrates a real cart interaction
(state, quantities, totals, focus management), honest pricing with sale values,
product cards built around real photography, filters, and a checkout flow that
stops exactly where a sample should.

## Make it yours

- Products: edit the objects in `app/src/content.js`; `category` drives the filters, and `price`/`wasPrice` drive the cart and visible prices.
- Cart: `FREE_SHIPPING` in `app/src/content.js`; `money()` in `app/src/money.js` controls currency formatting — swap `$` for `£` and adjust decimals.
- Art: photography lives in `app/src/assets/`. Keep the `4 / 5` product crop and replace the files when your own shoot arrives. Credits are in `ASSETS.md`.
- Real checkout: replace `handleCheckout` in `app/src/App.jsx` with a POST to Stripe Checkout or Shopify's cart API, then re-test the drawer focus trap and empty state.

## Photography

The site uses eight locally hosted Pexels photographs, all free under the Pexels
license. Source pages, photographers and crops are listed in
[`ASSETS.md`](ASSETS.md). The shop is fictional; the images are reference
product photography.

## Limits

The cart lives in memory, so a reload empties it. There are no product pages,
variants, stock checks, tax rules or payment. That is deliberate: it is a
storefront sample, not a shop you can take money on.
