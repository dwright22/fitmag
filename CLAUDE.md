# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (defaults to :3000, bumps to :3001 if occupied)
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint (requires eslint + eslint-config-next, already installed)
```

No test suite is configured.

## Environment Variables

Requires `.env.local` at the project root (never committed):

```
STRIPE_SECRET_KEY=sk_test_...           # Server only — never in client bundle
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...  # Client-safe
```

## Stack

- **Next.js 14** App Router, TypeScript, `src/` directory layout, path alias `@/*` → `src/*`
- **Tailwind CSS v4** — configured entirely via `src/app/globals.css` using `@import "tailwindcss"` and `@theme {}`. No `tailwind.config.ts` consumed at runtime. PostCSS plugin is `@tailwindcss/postcss`.
- **Framer Motion v12** — entrance animations, layout transitions, page transitions via `AnimatePresence`
- **GSAP + ScrollTrigger** — dynamically imported (async) inside `useEffect` in `Hero.tsx` to scrub the Remotion player on scroll
- **Remotion v4 + `@remotion/player`** — renders animated sequences as React components in the browser (no pre-rendered video files). All `<Player>` instances require `acknowledgeRemotionLicense` and must use `next/dynamic` with `{ ssr: false }` to prevent hydration errors.
- **`react-intersection-observer`** — `useInView` hook drives all scroll-triggered reveals
- **Stripe** — `stripe` (server), `@stripe/stripe-js` + `@stripe/react-stripe-js` (client)

## Architecture

### Routes

| Route | Type | Notes |
|---|---|---|
| `/` | Server component | Landing page, sequences all section components |
| `/collection` | Server component | Collection page — hero + 4 category rows (Watches, Straps, Winders, Travel/Tools) |
| `/product` | Client only (`ssr: false`) | Product detail page — `page.tsx` is a `dynamic()` wrapper around `ProductClient.tsx` |
| `/api/create-payment-intent` | API Route (server) | Creates Stripe PaymentIntent; requires `STRIPE_SECRET_KEY` |

### Data layer

- `src/data/variants.ts` — **single source of truth** for all 4 watch variants and the product price. Imported by `WatchGallery`, `CartContext`, `ProductClient`, `CartDrawer`, and `CollectionContent`. Never duplicate variant data.
- `src/data/accessories.ts` — **single source of truth** for all 12 fictional accessories across 3 categories (`STRAPS`, `WINDERS`, `TRAVEL_TOOLS`). Imported by `CollectionContent` and `AccessoryCard`. The `Accessory` interface and `AccessoryCategory` type are defined here.

### Accessories data shape

```ts
export type AccessoryCategory = "straps" | "winders" | "travel"

export interface Accessory {
  id: string
  category: AccessoryCategory
  name: string
  subtitle: string
  material: string
  price: number
  priceDisplay: string
  accentColor: string   // hex — used for card highlight & icon color
  compatibility?: string
  badge?: string
}
```

**Products:** 5 straps ($150–$420), 4 winders/cases ($300–$1,200), 3 travel/tools ($60–$250).

### Cart compatibility note

`CartContext` only supports watch variants (`VARIANTS.find(v => v.id === variantId)`). Accessory "Add to Cart" buttons call `open()` (opens the drawer) but do NOT call `addItem()`. Marked with `// TODO: implement accessory cart` in `AccessoryCard.tsx`.

### State

`CartContext` (`src/context/CartContext.tsx`) holds all cart state: one item at a time (one-product store). State is persisted to `localStorage` under `"arcvs-cart"` and rehydrated on mount.

### Provider tree

All client-only providers live in `src/components/Providers.tsx` (`"use client"`), which is imported into `layout.tsx`. The tree is:

```
<CartProvider>
  <StripeProvider>          ← loadStripe() at module level; wraps in <Elements>
    <AnimatePresence>       ← keyed by usePathname() for page transitions
      {children}
    </AnimatePresence>
    <CartDrawer />          ← global overlay, outside page transition
    <SuccessToast />        ← global overlay, fires via custom DOM event
  </StripeProvider>
</CartProvider>
```

### Remotion layer

`src/remotion/` holds three compositions and a `Root.tsx` registry (for CLI rendering):

| Composition | Used in | What it does |
|---|---|---|
| `HeroWatchComposition` | `Hero.tsx`, `ProductClient.tsx` | SVG watch rotating ±12° with specular highlight. Accepts optional `inputProps: { hourDeg, minuteDeg, secondDeg }` — when passed, the watch hands rotate to those angles. Defaults to 0° (12 o'clock). |
| `WatchDialTransitionComposition` | `WatchGallery.tsx` | `rotateY` flip between two dial faces on variant switch |
| `StatRevealComposition` | `StatSection.tsx` | Spring-animated word-by-word reveal |

**`HeroWatchComposition` inputProps:** `{ hourDeg?: number; minuteDeg?: number; secondDeg?: number }` — all optional, default 0. `ProductClient` passes real-time angles that tick every second. `Hero.tsx` passes nothing (hands sit at 12 o'clock).

### Watch hand animation

`WatchMini` (`src/components/WatchMini.tsx`) uses **real-time hand animation** instead of a container spin:

- On scroll into view (`useInView`), hands spring-animate from 0° to the current real time
- Hour: `(hours % 12) * 30 + minutes * 0.5` degrees
- Minute: `minutes * 6 + seconds * 0.1` degrees
- Second: `seconds * 6` degrees (accumulated monotonically to prevent backward animation)
- When `rotate={true}` (active card), a `setInterval` ticks the second and minute hands live every second
- **Critical SVG pattern:** Each hand is a `<motion.g transform="translate(48, 60)" style={{ transformOrigin: "0px 0px" }}>` with a `<line>` drawn from `(0,0)` upward. This is the only reliable way to pivot SVG elements in Framer Motion — translate to center first, rotate around `(0,0)`.

### Checkout flow

`CartDrawer` → "Proceed to Checkout" → `CheckoutModal` mounts → `POST /api/create-payment-intent` → Stripe `confirmCardPayment` → success fires `fireSuccessToast()` (custom DOM event) → `SuccessToast` renders.

### Animation conventions

- Scroll-triggered section reveals: `useInView({ threshold: 0.15, triggerOnce: true })` + Framer Motion `initial`/`animate`
- CSS animations (marquee, scroll pulse, Ken Burns, particle drift): `@keyframes` in `globals.css`
- All motion respects `prefers-reduced-motion` via global CSS rule
- **Horizontal scroll rows:** use `className="overflow-x-auto scroll-track snap-x snap-mandatory"` — `.scroll-track` hides the scrollbar (defined in `globals.css`)

### Design tokens

CSS custom properties on `:root` in `globals.css`: `--black #0D0D0D`, `--white`, `--gold #C9A84C`, `--silver #A8B2BD`, `--muted #5A5A5A`, `--surface #141414`. Mirrored into Tailwind v4 via `@theme { --color-* }`.

### Visual assets

All watch illustrations are inline SVGs — no image files. `WatchMini` is in `src/components/WatchMini.tsx` (shared by `WatchGallery`, `CartDrawer`, and `CollectionContent`). `WatchBody` in `HeroWatch.tsx`. Accessory icons (`StrapIcon`, `WinderIcon`, `TravelIcon`) are inline SVGs defined inside `AccessoryCard.tsx`. Feature visuals in `FeatureSections.tsx`.

### Component inventory

| Component | Purpose |
|---|---|
| `Navigation.tsx` | Fixed navbar; links array has `{ label, href }` shape; "Collection" routes to `/collection` via `<Link>`, others are `<a href="#">` |
| `Hero.tsx` | Full-viewport hero with GSAP scroll-scrubbed Remotion player |
| `WatchGallery.tsx` | 4 variant cards with `WatchMini` (real-time hands) + DialTransition Remotion player |
| `WatchMini.tsx` | Reusable mini watch SVG with animated hands; `rotate` prop enables live ticking |
| `AccessoryCard.tsx` | Accessory product card (220×300px); category SVG icon + name + price + pill CTA |
| `CategoryRow.tsx` | Horizontal scroll row with header, "View All" link, and hidden scrollbar |
| `CollectionHero.tsx` | Above-fold banner for `/collection`; pure Framer Motion, no Remotion |
| `CollectionContent.tsx` | `"use client"` orchestrator for 4 `CategoryRow` sections on the collection page |
| `ProductClient.tsx` | Product detail; left panel sticky watch display with live hands via inputProps; right panel variant selector + qty + cart |
| `CartDrawer.tsx` | Slide-out cart panel |
| `CheckoutModal.tsx` | Stripe card checkout modal |

## Z-index Layering

nav `z-50` → drawer backdrop `z-60` → drawer panel `z-70` → modal backdrop `z-80` → modal card `z-90` → toast `z-100`

## Stripe Test Cards

| Card | Result |
|---|---|
| `4242 4242 4242 4242` | Success |
| `4000 0000 0000 0002` | Declined |
| `4000 0025 0000 3155` | Requires 3D Secure |

Use any future expiry date and any 3-digit CVC.
