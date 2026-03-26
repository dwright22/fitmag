// src/components/CartDrawer.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useCart, type CartItem } from "@/context/CartContext";
import { WatchMini } from "@/components/WatchMini";
import { VARIANTS } from "@/data/variants";
import CheckoutModal from "@/components/CheckoutModal";

function CartLineItem({ item }: { item: CartItem }) {
  const { removeItem, updateQty } = useCart();
  const variant = item.type === "watch" ? VARIANTS.find((v) => v.id === item.variantId) : null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 16 }}
      transition={{ duration: 0.3 }}
      className="flex gap-4 items-start py-5"
      style={{ borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}
    >
      {/* Thumbnail */}
      <div
        style={{
          width: 80,
          height: 100,
          borderRadius: 12,
          background: variant?.bg ?? "#1a1a1a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          border: item.type === "accessory" ? `1px solid ${item.accentColor}30` : "none",
        }}
      >
        {item.type === "watch" ? (
          <div style={{ transform: "scale(0.6)", transformOrigin: "center" }}>
            <WatchMini accent={variant?.accent ?? "#C9A84C"} rotate={false} />
          </div>
        ) : (
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: `${item.accentColor}20`,
            border: `1px solid ${item.accentColor}50`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="3" y="3" width="12" height="12" rx="3" stroke={item.accentColor} strokeWidth="1.2" fill="none" />
              <circle cx="9" cy="9" r="2.5" fill={item.accentColor} fillOpacity="0.6" />
            </svg>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1">
        <p className="text-white text-sm font-medium mb-0.5">{item.name}</p>
        <p
          className="text-[11px] uppercase tracking-[0.1em] mb-3"
          style={{ color: "var(--muted)" }}
        >
          {item.strap}
        </p>

        {/* Qty controls */}
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={() => updateQty(item.key, item.qty - 1)}
            disabled={item.qty <= 1}
            style={{
              width: 28, height: 28, borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.15)",
              color: item.qty <= 1 ? "rgba(255,255,255,0.2)" : "white",
              background: "transparent", fontSize: 16,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: item.qty <= 1 ? "not-allowed" : "pointer",
            }}
          >−</button>
          <span className="text-white text-sm w-4 text-center">{item.qty}</span>
          <button
            onClick={() => updateQty(item.key, item.qty + 1)}
            disabled={item.qty >= 10}
            style={{
              width: 28, height: 28, borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.15)",
              color: item.qty >= 10 ? "rgba(255,255,255,0.2)" : "white",
              background: "transparent", fontSize: 16,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: item.qty >= 10 ? "not-allowed" : "pointer",
            }}
          >+</button>
        </div>

        <button
          onClick={() => removeItem(item.key)}
          className="text-[10px] uppercase tracking-[0.1em]"
          style={{ color: "var(--muted)", background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
          Remove
        </button>
      </div>

      {/* Price */}
      <p className="text-sm font-medium" style={{ color: "var(--gold)" }}>
        {item.priceDisplay}
      </p>
    </motion.div>
  );
}

export default function CartDrawer() {
  const { items, isOpen, close, totalCents } = useCart();
  const totalDisplay = `$${(totalCents / 100).toLocaleString()}`;
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="cart-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={close}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.6)",
                zIndex: 60,
              }}
            />

            {/* Drawer panel */}
            <motion.div
              key="cart-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "min(420px, 100vw)",
                background: "#141414",
                borderLeft: "2px solid var(--gold)",
                zIndex: 70,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-6 py-5"
                style={{ borderBottom: "0.5px solid rgba(255,255,255,0.08)" }}
              >
                <span
                  className="text-[11px] uppercase tracking-[0.2em]"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  Your Cart {items.length > 0 && `(${items.length})`}
                </span>
                <button
                  onClick={close}
                  style={{ color: "rgba(255,255,255,0.4)", fontSize: 18, lineHeight: 1 }}
                  aria-label="Close cart"
                >
                  ✕
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto px-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                    <p style={{ color: "var(--muted)", fontSize: 14 }}>
                      Your cart is empty.
                    </p>
                    <Link
                      href="/product"
                      onClick={close}
                      className="text-xs uppercase tracking-[0.15em]"
                      style={{ color: "var(--gold)", textDecoration: "none" }}
                    >
                      Shop Now →
                    </Link>
                  </div>
                ) : (
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <CartLineItem key={item.key} item={item} />
                    ))}
                  </AnimatePresence>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div
                  className="px-6 py-6"
                  style={{ borderTop: "0.5px solid rgba(255,255,255,0.08)" }}
                >
                  <div className="flex justify-between items-center mb-5">
                    <span
                      className="text-[11px] uppercase tracking-[0.15em]"
                      style={{ color: "var(--muted)" }}
                    >
                      Subtotal
                    </span>
                    <span className="text-sm font-medium" style={{ color: "var(--gold)" }}>
                      {totalDisplay}
                    </span>
                  </div>

                  <button
                    onClick={() => setCheckoutOpen(true)}
                    className="btn-pill w-full mb-3"
                    style={{
                      borderColor: "var(--gold)",
                      color: "var(--gold)",
                      width: "100%",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor = "var(--gold)";
                      (e.currentTarget as HTMLElement).style.color = "#0D0D0D";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                      (e.currentTarget as HTMLElement).style.color = "var(--gold)";
                    }}
                  >
                    Proceed to Checkout
                  </button>

                  <button
                    onClick={close}
                    className="w-full text-center text-[10px] uppercase tracking-[0.15em]"
                    style={{ color: "var(--muted)", background: "none", border: "none", cursor: "pointer" }}
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {checkoutOpen && (
          <CheckoutModal onClose={() => setCheckoutOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
