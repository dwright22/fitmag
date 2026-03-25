// src/components/Providers.tsx
"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { CartProvider } from "@/context/CartContext";
import { StripeProvider } from "@/components/StripeProvider";
import CartDrawer from "@/components/CartDrawer";
import SuccessToast from "@/components/SuccessToast";

export function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <CartProvider>
      <StripeProvider>
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
        {/* Global overlays — outside the page transition motion.div so they persist across routes */}
        <CartDrawer />
        <SuccessToast />
      </StripeProvider>
    </CartProvider>
  );
}
