// src/data/variants.ts

export const VARIANTS = [
  {
    id: 0,
    name: "Obsidian Night",
    strap: "Black Rubber",
    bg: "linear-gradient(145deg, #1a1a1a 0%, #0d0d0d 100%)",
    accent: "#C9A84C",
    fromColor: "#111",
    toColor: "#1a1a1a",
    fromAccent: "#C9A84C",
    toAccent: "#C9A84C",
  },
  {
    id: 1,
    name: "Arctic Blue",
    strap: "Steel Bracelet",
    bg: "linear-gradient(145deg, #0d1a2e 0%, #081018 100%)",
    accent: "#A8B2BD",
    fromColor: "#1a1a1a",
    toColor: "#0d1a2e",
    fromAccent: "#C9A84C",
    toAccent: "#A8B2BD",
  },
  {
    id: 2,
    name: "Champagne",
    strap: "Cognac Leather",
    bg: "linear-gradient(145deg, #2a1f0d 0%, #1a1208 100%)",
    accent: "#C9A84C",
    fromColor: "#0d1a2e",
    toColor: "#2a1f0d",
    fromAccent: "#A8B2BD",
    toAccent: "#C9A84C",
  },
  {
    id: 3,
    name: "Slate",
    strap: "Grey Nylon",
    bg: "linear-gradient(145deg, #1a1c1e 0%, #0e1012 100%)",
    accent: "#A8B2BD",
    fromColor: "#2a1f0d",
    toColor: "#1a1c1e",
    fromAccent: "#C9A84C",
    toAccent: "#A8B2BD",
  },
] as const;

export type Variant = (typeof VARIANTS)[number];

export const PRODUCT_PRICE_CENTS = 240000; // $2,400.00 — Stripe requires integer cents
export const PRODUCT_PRICE_DISPLAY = "$2,400";
