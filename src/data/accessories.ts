export type AccessoryCategory = "straps" | "winders" | "travel";

export interface Accessory {
  id: string;
  category: AccessoryCategory;
  name: string;
  subtitle: string;
  material: string;
  price: number;
  priceDisplay: string;
  accentColor: string;
  compatibility?: string;
  badge?: string;
}

export const STRAPS: Accessory[] = [
  {
    id: "strap-midnight-alligator",
    category: "straps",
    name: "Midnight Alligator",
    subtitle: "Hand-stitched alligator leather",
    material: "Alligator Leather",
    price: 380,
    priceDisplay: "$380",
    accentColor: "#C9A84C",
    compatibility: "Fits all ARCVS One variants",
  },
  {
    id: "strap-sand-dune-nato",
    category: "straps",
    name: "Sand Dune NATO",
    subtitle: "Ballistic nylon, steel hardware",
    material: "Ballistic Nylon",
    price: 150,
    priceDisplay: "$150",
    accentColor: "#A8B2BD",
    compatibility: "Fits all ARCVS One variants",
  },
  {
    id: "strap-carbon-rubber",
    category: "straps",
    name: "Carbon Fibre Rubber",
    subtitle: "Vulcanised rubber, carbon weave finish",
    material: "Vulcanised Rubber",
    price: 195,
    priceDisplay: "$195",
    accentColor: "#5A5A5A",
    compatibility: "Fits all ARCVS One variants",
  },
  {
    id: "strap-brushed-titanium",
    category: "straps",
    name: "Brushed Titanium Bracelet",
    subtitle: "Grade 5 titanium, tool-free adjustment",
    material: "Grade 5 Titanium",
    price: 420,
    priceDisplay: "$420",
    accentColor: "#A8B2BD",
    compatibility: "Fits all ARCVS One variants",
    badge: "New",
  },
  {
    id: "strap-cognac-saddle",
    category: "straps",
    name: "Cognac Saddle Leather",
    subtitle: "Full-grain saddle leather, natural patina",
    material: "Full-Grain Leather",
    price: 340,
    priceDisplay: "$340",
    accentColor: "#C9A84C",
    compatibility: "Fits all ARCVS One variants",
  },
];

export const WINDERS: Accessory[] = [
  {
    id: "winder-obsidian-single",
    category: "winders",
    name: "Obsidian Single Winder",
    subtitle: "Carbon-black lacquer, whisper-quiet motor",
    material: "Lacquered Carbon",
    price: 320,
    priceDisplay: "$320",
    accentColor: "#C9A84C",
  },
  {
    id: "winder-walnut-dome",
    category: "winders",
    name: "Walnut Display Dome",
    subtitle: "Solid walnut base, hand-blown glass dome",
    material: "Solid Walnut + Glass",
    price: 480,
    priceDisplay: "$480",
    accentColor: "#A8B2BD",
  },
  {
    id: "winder-carbon-quad",
    category: "winders",
    name: "Carbon Quad Winder",
    subtitle: "Winds four watches, carbon fibre shell",
    material: "Carbon Fibre",
    price: 1200,
    priceDisplay: "$1,200",
    accentColor: "#C9A84C",
    badge: "Limited",
  },
  {
    id: "winder-leather-case",
    category: "winders",
    name: "Leather Watch Roll Case",
    subtitle: "Full-grain leather, holds three watches",
    material: "Full-Grain Leather",
    price: 300,
    priceDisplay: "$300",
    accentColor: "#C9A84C",
  },
];

export const TRAVEL_TOOLS: Accessory[] = [
  {
    id: "travel-leather-roll",
    category: "travel",
    name: "Leather Travel Roll",
    subtitle: "Two watches + two straps, airline-ready",
    material: "Full-Grain Leather",
    price: 250,
    priceDisplay: "$250",
    accentColor: "#C9A84C",
  },
  {
    id: "tool-spring-bar",
    category: "travel",
    name: "Spring Bar Tool Kit",
    subtitle: "Stainless steel, three-piece professional set",
    material: "Stainless Steel",
    price: 80,
    priceDisplay: "$80",
    accentColor: "#A8B2BD",
  },
  {
    id: "tool-polish-set",
    category: "travel",
    name: "Microfibre Polishing Set",
    subtitle: "Three-cloth system, anti-static treated",
    material: "Microfibre",
    price: 60,
    priceDisplay: "$60",
    accentColor: "#5A5A5A",
  },
];
