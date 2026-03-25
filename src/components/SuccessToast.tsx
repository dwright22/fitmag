// src/components/SuccessToast.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const TOAST_EVENT = "arcvs:order-success";

export function fireSuccessToast(variantName: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { variantName } }));
  }
}

export default function SuccessToast() {
  const [visible, setVisible] = useState(false);
  const [variantName, setVariantName] = useState("");

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ variantName: string }>).detail;
      setVariantName(detail.variantName);
      setVisible(true);
      setTimeout(() => setVisible(false), 4000);
    };
    window.addEventListener(TOAST_EVENT, handler);
    return () => window.removeEventListener(TOAST_EVENT, handler);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 100,
            background: "#141414",
            borderLeft: "2px solid var(--gold)",
            borderRadius: 8,
            padding: "14px 20px",
            minWidth: 260,
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          }}
        >
          <p className="text-white text-sm font-medium mb-1">
            Order confirmed — {variantName}
          </p>
          <p className="text-[11px]" style={{ color: "var(--muted)" }}>
            Thank you for your purchase.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
