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

// ─── Types ───────────────────────────────────────────────────────────────────

export interface CartItem {
  variantId: number;
  name: string;
  strap: string;
  priceDisplay: string;
  priceCents: number;
  qty: number;
}

interface CartState {
  item: CartItem | null;
  isOpen: boolean;
}

type CartAction =
  | { type: "ADD_ITEM"; variantId: number }
  | { type: "ADD_ITEM_WITH_QTY"; variantId: number; qty: number }
  | { type: "REMOVE_ITEM" }
  | { type: "UPDATE_QTY"; qty: number }
  | { type: "CLEAR" }
  | { type: "OPEN" }
  | { type: "CLOSE" }
  | { type: "HYDRATE"; state: CartState };

interface CartContextValue extends CartState {
  totalCents: number;
  addItem: (variantId: number) => void;
  addItemWithQty: (variantId: number, qty: number) => void;
  removeItem: () => void;
  updateQty: (qty: number) => void;
  clearCart: () => void;
  open: () => void;
  close: () => void;
}

// ─── Reducer ─────────────────────────────────────────────────────────────────

const STORAGE_KEY = "arcvs-cart";

function buildItem(variantId: number, qty: number): CartItem {
  const v = VARIANTS.find((v) => v.id === variantId)!;
  return {
    variantId,
    name: v.name,
    strap: v.strap,
    priceDisplay: PRODUCT_PRICE_DISPLAY,
    priceCents: PRODUCT_PRICE_CENTS,
    qty,
  };
}

function clampQty(qty: number): number {
  return Math.min(Math.max(qty, 1), 10);
}

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.item;
      if (existing && existing.variantId === action.variantId) {
        return {
          ...state,
          isOpen: true,
          item: { ...existing, qty: clampQty(existing.qty + 1) },
        };
      }
      return {
        ...state,
        isOpen: true,
        item: buildItem(action.variantId, 1),
      };
    }
    case "ADD_ITEM_WITH_QTY": {
      const existing = state.item;
      const addQty = clampQty(action.qty);
      if (existing && existing.variantId === action.variantId) {
        return {
          ...state,
          isOpen: true,
          item: { ...existing, qty: clampQty(existing.qty + addQty) },
        };
      }
      return {
        ...state,
        isOpen: true,
        item: buildItem(action.variantId, addQty),
      };
    }
    case "REMOVE_ITEM":
      return { ...state, item: null };
    case "UPDATE_QTY": {
      if (!state.item) return state;
      if (action.qty <= 0) return { ...state, item: null };
      return { ...state, item: { ...state.item, qty: clampQty(action.qty) } };
    }
    case "CLEAR":
      return { ...state, item: null, isOpen: false };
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

const initialState: CartState = { item: null, isOpen: false };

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

  const totalCents = state.item
    ? state.item.priceCents * state.item.qty
    : 0;

  const value: CartContextValue = {
    ...state,
    totalCents,
    addItem: (variantId) => dispatch({ type: "ADD_ITEM", variantId }),
    addItemWithQty: (variantId, qty) => dispatch({ type: "ADD_ITEM_WITH_QTY", variantId, qty }),
    removeItem: () => dispatch({ type: "REMOVE_ITEM" }),
    updateQty: (qty) => dispatch({ type: "UPDATE_QTY", qty }),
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
