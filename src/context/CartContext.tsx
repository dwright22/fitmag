// src/context/CartContext.tsx
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";
import { VARIANTS, PRODUCT_PRICE_CENTS, PRODUCT_PRICE_DISPLAY } from "@/data/variants";
import type { Accessory } from "@/data/accessories";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface CartItem {
  key: string;            // unique identifier: "watch-1", "accessory-strap-id"
  type: "watch" | "accessory";
  variantId?: number;     // watch only
  accessoryId?: string;   // accessory only
  name: string;
  strap: string;          // strap name for watches; subtitle for accessories
  priceDisplay: string;
  priceCents: number;
  qty: number;
  accentColor: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: "ADD_ITEM"; variantId: number }
  | { type: "ADD_ITEM_WITH_QTY"; variantId: number; qty: number }
  | { type: "ADD_ACCESSORY"; accessory: Accessory; qty: number }
  | { type: "REMOVE_ITEM"; key: string }
  | { type: "UPDATE_QTY"; key: string; qty: number }
  | { type: "CLEAR" }
  | { type: "OPEN" }
  | { type: "CLOSE" }
  | { type: "HYDRATE"; state: CartState };

interface CartContextValue extends CartState {
  totalCents: number;
  addItem: (variantId: number) => void;
  addItemWithQty: (variantId: number, qty: number) => void;
  addAccessory: (accessory: Accessory, qty?: number) => void;
  removeItem: (key: string) => void;
  updateQty: (key: string, qty: number) => void;
  clearCart: () => void;
  open: () => void;
  close: () => void;
}

// ─── Reducer ─────────────────────────────────────────────────────────────────

const STORAGE_KEY = "arcvs-cart";

function buildItem(variantId: number, qty: number): CartItem {
  const v = VARIANTS.find((v) => v.id === variantId)!;
  return {
    key: `watch-${variantId}`,
    type: "watch",
    variantId,
    name: v.name,
    strap: v.strap,
    priceDisplay: PRODUCT_PRICE_DISPLAY,
    priceCents: PRODUCT_PRICE_CENTS,
    qty,
    accentColor: v.accent,
  };
}

function buildAccessoryItem(accessory: Accessory, qty: number): CartItem {
  return {
    key: `accessory-${accessory.id}`,
    type: "accessory",
    accessoryId: accessory.id,
    name: accessory.name,
    strap: accessory.subtitle,
    priceDisplay: accessory.priceDisplay,
    priceCents: accessory.price * 100,
    qty,
    accentColor: accessory.accentColor,
  };
}

function clampQty(qty: number): number {
  return Math.min(Math.max(qty, 1), 10);
}

function upsert(items: CartItem[], key: string, make: () => CartItem, addQty: number): CartItem[] {
  const idx = items.findIndex((i) => i.key === key);
  if (idx >= 0) {
    const updated = [...items];
    updated[idx] = { ...updated[idx], qty: clampQty(updated[idx].qty + addQty) };
    return updated;
  }
  return [...items, make()];
}

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const key = `watch-${action.variantId}`;
      return {
        ...state,
        isOpen: true,
        items: upsert(state.items, key, () => buildItem(action.variantId, 1), 1),
      };
    }
    case "ADD_ITEM_WITH_QTY": {
      const key = `watch-${action.variantId}`;
      const qty = clampQty(action.qty);
      return {
        ...state,
        isOpen: true,
        items: upsert(state.items, key, () => buildItem(action.variantId, qty), qty),
      };
    }
    case "ADD_ACCESSORY": {
      const key = `accessory-${action.accessory.id}`;
      const qty = clampQty(action.qty);
      return {
        ...state,
        isOpen: true,
        items: upsert(state.items, key, () => buildAccessoryItem(action.accessory, qty), qty),
      };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((i) => i.key !== action.key) };
    case "UPDATE_QTY": {
      if (action.qty <= 0) {
        return { ...state, items: state.items.filter((i) => i.key !== action.key) };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.key === action.key ? { ...i, qty: clampQty(action.qty) } : i
        ),
      };
    }
    case "CLEAR":
      return { ...state, items: [], isOpen: false };
    case "OPEN":
      return { ...state, isOpen: true };
    case "CLOSE":
      return { ...state, isOpen: false };
    case "HYDRATE":
      return action.state;
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────

const CartContext = createContext<CartContextValue | null>(null);

const initialState: CartState = { items: [], isOpen: false };

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: CartState = JSON.parse(stored);
        dispatch({ type: "HYDRATE", state: { ...parsed, isOpen: false } });
      }
    } catch {
      // ignore malformed storage
    }
  }, []);

  // Persist to localStorage on every state change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const totalCents = state.items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);

  const value: CartContextValue = {
    ...state,
    totalCents,
    addItem: (variantId) => dispatch({ type: "ADD_ITEM", variantId }),
    addItemWithQty: (variantId, qty) => dispatch({ type: "ADD_ITEM_WITH_QTY", variantId, qty }),
    addAccessory: (accessory, qty = 1) => dispatch({ type: "ADD_ACCESSORY", accessory, qty }),
    removeItem: (key) => dispatch({ type: "REMOVE_ITEM", key }),
    updateQty: (key, qty) => dispatch({ type: "UPDATE_QTY", key, qty }),
    clearCart: () => dispatch({ type: "CLEAR" }),
    open: () => dispatch({ type: "OPEN" }),
    close: () => dispatch({ type: "CLOSE" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
