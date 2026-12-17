# Marrow Supply — warm editorial sample storefront

A self-contained sample shop for a fictional Somerset homeware brand: six
small-batch pieces, a shared-element product detail overlay, a working basket,
material filters, workshop notes, buyer quotes, journal rows, stockist data
flags and a monthly letter form. It is a **portfolio template** — the shop is
fictional and no payment is taken.

- Sector: E-commerce / small-batch homeware
- Stack: Next.js 16 (App Router, static export) + React 19.3, Tailwind CSS 4 +
  shadcn/ui, Motion 15.0.3, GSAP 3.15 + ScrollTrigger, Animate UI 2.5.1,
  React Bits, Magic UI and free Aceternity UI components.
- Run: `npm install` then `npm run dev` at <http://localhost:3000/marrow-supply/>.
- Build: `npm run build` exports the static site to `out/`, then publishes it
  to this folder's root for GitHub Pages.
- Source: `app/` (App Router entry) and `app/src/` (components, data, styles,
  images); shared UI in `components/` and `lib/`.

## Currency and data honesty

- **Currency:** GBP `£` everywhere (`app/src/money.js`). Free shipping threshold
  is £60. No dollar prices remain.
- **Ratings:** Removed. The source data had star ratings without review counts,
  so the cards no longer show stars. The three existing buyer quotes carry the
  proof instead.
- **Makers, workshop towns, dimensions, care:** Not present in the source data.
  Every product card and the expanded detail flag these fields as “Not
  recorded” / “data needed”. No names or measurements are invented. Add real
  values in `app/src/content.js`.
- **Stockists:** The brand brief claims 12 UK shops and 3 in Europe, but no shop
  names or towns are supplied. The stockist list shows the claimed counts and
  flags the missing town-level list; no shops are invented.
- **Journal:** Dates and article images are not in the source data. Rows show
  “Date not recorded” and use existing reference photography for the ImageTrail
  hover images. The oil-versus-lacquer Compare slider is skipped because real
  oiled and lacquered finish photography is not available.
- **Quotes:** The three quotes are the original template's sample copy, labelled
  “Verified buyer” as supplied. They are kept in the DOM as real text and in a
  screen-reader list.

## Components installed and where they are used

| Library | Component | Section / use |
| --- | --- | --- |
| React Bits | `Masonry` | Collection: six pieces, varied heights, Cedar Tray largest, spring reflow on filter, custom product cards via `renderItem`. |
| React Bits | `AccordionGallery` | Workshop: Oak, Linen and Glass panels; hover and keyboard focus expand; vertical tap-to-expand on phones. |
| React Bits | `Stack` | Buyer quotes: paper-card pile, drag or click sends the front card to the back, no autoplay. |
| React Bits | `Counter` | Workshop facts (6, 20 miles, 2018), stockist counts (12, 3), basket subtotal and free-shipping remainder. One counter system page-wide. |
| React Bits | `TrueFocus` | Hero headline “For the everyday table.”; words focus in sequence, “table.” last and sharpest. |
| React Bits | `GradualBlur` | Hero image bottom edge, melting into the paper with the caption in the blur zone. |
| React Bits | `Noise` | Fixed paper-grain overlay across the page at 3.5% opacity, static. |
| React Bits | `ImageTrail` | Journal rows: small reference images trail the cursor on hover. |
| Magic UI | `Lens` | Expanded product detail: circular magnifier over the product image. |
| Magic UI | `ProgressiveBlur` | Installed; not used because `GradualBlur` was chosen for the hero edge. |
| Magic UI | `Highlighter` | Workshop facts: hand-drawn marker stroke behind “Repairs, free, for life”, drawn in on scroll. |
| Magic UI | `AnimatedList` | Stockists: rows spring in sequence when the list enters view. |
| Aceternity UI | `LayoutGrid` | Installed; not used because `Masonry` was chosen as the single collection grid. |
| Aceternity UI | `Compare` | Installed; not used because real oiled/lacquered finish photography is missing. |
| Aceternity UI | `AppleCardsCarousel` | Installed; not used because journal images are missing, so journal rows use `ImageTrail`. |
| Aceternity UI | `parallax-grid-scroll` | **Not installed:** the registry returned `Unauthorized` (Pro/All-Access). GSAP ScrollTrigger handles parallax. |
| Aceternity UI | `Expandable Card On Click` | **Not installed:** Pro/All-Access registry returned `Unauthorized`. The shared-element expansion is built with Motion `layoutId`. |
| Animate UI | `Sheet` | Basket drawer: full width on phones, focus trap, Escape close, focus return, quantity, remove, subtotal, free-shipping progress. |
| Animate UI | `Tabs` | Material filters: All, Wood, Textile, Glass, Ceramic. |
| Animate UI | `Hover Card` | Maker details in the expanded product detail: workshop town and what they make. |
| Animate UI | `Image Zoom` | Expanded product detail: click or tap to zoom the product image. |
| GSAP | `gsap`, `@gsap/react` | ScrollTrigger registered in `app/src/gsap.js`; hero clip/scale/parallax, heading blur resolve, kicker hairlines, word-by-word story scrub, background paper-to-linen opacity scrub. |
| Motion | `motion` 15.0.3 | Shared-element product detail (`layoutId` for image, title and description), basket, filters, stack, list and sheet transitions. |

## Motion and accessibility

- Custom motion uses transform, opacity, clip-path and filter. The installed
  `AccordionGallery` animates its panel `flex-grow` internally; all other
  custom motion avoids layout properties.
- `prefers-reduced-motion`: no hero clip/scale/parallax, no heading or word
  blur scrub, no background scrub, no Stack physics, no ImageTrail, static
  Masonry, all words fully readable, and the basket and filters still work.
- The product detail is a modal dialog with focus trap, Escape close, backdrop
  close and focus return. The basket uses the Animate UI Sheet (Radix Dialog)
  for focus management.
- Axe checks on the page, product detail and basket returned zero WCAG A/AA
  violations in the local build.

## Files

| File | Role |
| --- | --- |
| `app/layout.jsx` | Root layout, metadata, motion boot script and global CSS import. |
| `app/page.jsx` | Renders the Marrow Supply app. |
| `app/src/App.jsx` | Client state: cart, sheet, active product, material filter, search, menu, responsive Masonry columns. |
| `app/src/content.js` | Products, journal notes, quotes, stockist counts, workshop gallery, data-gap notes. |
| `app/src/money.js` | GBP formatter. |
| `app/src/gsap.js` | GSAP + ScrollTrigger registration. |
| `app/src/components/Hero.jsx` | TrueFocus headline, hero image clip/scale/parallax, GradualBlur, trust points. |
| `app/src/components/ProductCard.jsx` | Masonry card: image, stamped badge, add-to-basket rise, maker/material/size flags. |
| `app/src/components/ProductDetail.jsx` | Motion `layoutId` shared-element overlay (image, title, description) with Lens, ImageZoom, Hover Card, quantity and add. |
| `app/src/components/BasketSheet.jsx` | Animate UI Sheet content with Counter subtotal and free-shipping progress. |
| `app/src/components/Workshop.jsx` | AccordionGallery, word-by-word story, facts table, Counter, Highlighter. |
| `app/src/components/Quotes.jsx` | Stack of three paper quote cards plus screen-reader text list. |
| `app/src/components/Journal.jsx` | ImageTrail rows with date flags. |
| `app/src/components/Stockists.jsx` | AnimatedList stockist rows, counters, letter signup. |
| `app/src/components/Kicker.jsx` | Mono small-caps kicker with hairline draw-in. |
| `app/src/components/SectionHeading.jsx` | Shared soft blur-resolve heading. |
| `app/src/components/WordReveal.jsx` | Word-by-word unblur scrubbed to scroll. |
| `app/src/styles.css` | Warm linen/oak/ceramic palette, layout, responsive rules, reduced motion. |
| `components/` | Installed React Bits components and patched helpers. |
| `components/ui/` | Installed Magic UI, Aceternity and shadcn/Animate UI wrappers. |
| `components/animate-ui/` | Animate UI Image Zoom primitive. |
| `next.config.mjs` | Static export, `/marrow-supply` base path and unoptimized images. |
| `scripts/publish.mjs` | Copies the exported files from `out/` to the repo root. |

## Limits

The cart lives in memory, so a reload empties it. There are no product pages,
variants, stock checks, tax rules or payment. The shop is fictional; the
photographs are reference imagery. That is deliberate: it is a storefront
sample, not a shop you can take money on.
