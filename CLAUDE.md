# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (defaults to :3000, bumps to :3001 if occupied)
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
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
| `/product` | Client only (`ssr: false`) | Product detail page — `page.tsx` is a `dynamic()` wrapper around `ProductClient.tsx` |
| `/api/create-payment-intent` | API Route (server) | Creates Stripe PaymentIntent; requires `STRIPE_SECRET_KEY` |

### Data layer

`src/data/variants.ts` is the **single source of truth** for all 4 watch variants and the product price. It is imported by `WatchGallery`, `CartContext`, `ProductClient`, and `CartDrawer`. Never duplicate variant data.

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
| `HeroWatchComposition` | `Hero.tsx`, `ProductClient.tsx` | SVG watch rotating ±12° with specular highlight |
| `WatchDialTransitionComposition` | `WatchGallery.tsx` | `rotateY` flip between two dial faces on variant switch |
| `StatRevealComposition` | `StatSection.tsx` | Spring-animated word-by-word reveal |

### Checkout flow

`CartDrawer` → "Proceed to Checkout" → `CheckoutModal` mounts → `POST /api/create-payment-intent` → Stripe `confirmCardPayment` → success fires `fireSuccessToast()` (custom DOM event) → `SuccessToast` renders.

### Animation conventions

- Scroll-triggered section reveals: `useInView({ threshold: 0.15, triggerOnce: true })` + Framer Motion `initial`/`animate`
- CSS animations (marquee, scroll pulse, Ken Burns, particle drift): `@keyframes` in `globals.css`
- All motion respects `prefers-reduced-motion` via global CSS rule

### Design tokens

CSS custom properties on `:root` in `globals.css`: `--black #0D0D0D`, `--white`, `--gold #C9A84C`, `--silver #A8B2BD`, `--muted #5A5A5A`, `--surface #141414`. Mirrored into Tailwind v4 via `@theme { --color-* }`.

### Visual assets

All watch illustrations are inline SVGs — no image files. `WatchMini` is in `src/components/WatchMini.tsx` (shared by `WatchGallery` and `CartDrawer`). `WatchBody` in `HeroWatch.tsx`. Feature visuals in `FeatureSections.tsx`.

## Z-index Layering

nav `z-50` → drawer backdrop `z-60` → drawer panel `z-70` → modal backdrop `z-80` → modal card `z-90` → toast `z-100`

## Stripe Test Cards

| Card | Result |
|---|---|
| `4242 4242 4242 4242` | Success |
| `4000 0000 0000 0002` | Declined |
| `4000 0025 0000 3155` | Requires 3D Secure |

Use any future expiry date and any 3-digit CVC.
