// src/components/CheckoutModal.tsx
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  useStripe,
  useElements,
  CardElement,
} from "@stripe/react-stripe-js";
import { useCart } from "@/context/CartContext";
import { fireSuccessToast } from "@/components/SuccessToast";

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: "#ffffff",
      fontFamily: "Inter, sans-serif",
      fontSize: "15px",
      fontWeight: "300",
      "::placeholder": { color: "#5a5a5a" },
      backgroundColor: "transparent",
    },
    invalid: { color: "#ff6b6b" },
  },
};

interface Props {
  onClose: () => void;
}

type ModalState = "loading" | "ready" | "processing" | "error";

export default function CheckoutModal({ onClose }: Props) {
  const stripe = useStripe();
  const elements = useElements();
  const { items, totalCents, clearCart } = useCart();

  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [modalState, setModalState] = useState<ModalState>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Create PaymentIntent on mount
  useEffect(() => {
    async function init() {
      try {
        const res = await fetch("/api/create-payment-intent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: totalCents,
            variant: items[0]?.name ?? "Unknown",
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "API error");
        setClientSecret(data.clientSecret);
        setModalState("ready");
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Unable to initialize checkout."
        );
        setModalState("error");
      }
    }
    init();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async () => {
    if (!stripe || !elements || !clientSecret) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    setModalState("processing");
    setErrorMessage(null);

    const { error, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      { payment_method: { card } }
    );

    if (error) {
      setErrorMessage(error.message ?? "Payment failed. Please try again.");
      setModalState("ready");
      return;
    }

    if (paymentIntent?.status === "succeeded") {
      const firstName = items[0]?.name ?? "";
      clearCart();
      onClose();
      fireSuccessToast(firstName);
    }
  };

  const isProcessing = modalState === "processing";

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={!isProcessing ? onClose : undefined}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.85)",
          zIndex: 80,
        }}
      />

      {/* Modal card */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(520px, calc(100vw - 32px))",
          background: "#141414",
          border: "1px solid var(--gold)",
          borderRadius: 24,
          padding: "32px",
          zIndex: 90,
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <p
            className="text-[11px] uppercase tracking-[0.2em]"
            style={{ color: "var(--muted)" }}
          >
            Complete Your Order
          </p>
          {!isProcessing && (
            <button
              onClick={onClose}
              style={{ color: "rgba(255,255,255,0.4)", fontSize: 18, lineHeight: 1, background: "none", border: "none", cursor: "pointer" }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Order summary */}
        {items.length > 0 && (
          <div
            className="mb-6 pb-5"
            style={{ borderBottom: "0.5px solid rgba(255,255,255,0.08)" }}
          >
            {items.map((item) => (
              <div key={item.key} className="flex justify-between items-start mb-3 last:mb-0">
                <div>
                  <p className="text-white text-sm font-medium">{item.name}</p>
                  <p className="text-[11px] uppercase tracking-[0.1em] mt-0.5" style={{ color: "var(--muted)" }}>
                    {item.strap} · Qty {item.qty}
                  </p>
                </div>
                <p className="text-sm font-medium ml-4 shrink-0" style={{ color: "var(--gold)" }}>
                  {item.priceDisplay}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Stripe card field */}
        {modalState === "loading" && (
          <div className="py-8 text-center" style={{ color: "var(--muted)", fontSize: 13 }}>
            Initializing secure checkout…
          </div>
        )}

        {modalState === "error" && (
          <div className="py-6 text-center">
            <p className="text-sm mb-4" style={{ color: "#ff6b6b" }}>{errorMessage}</p>
            <button
              onClick={() => { setModalState("loading"); setErrorMessage(null); }}
              className="btn-pill"
            >
              Retry
            </button>
          </div>
        )}

        {(modalState === "ready" || modalState === "processing") && (
          <>
            <div
              className="mb-4 p-4"
              style={{
                background: "#1a1a1a",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <CardElement options={CARD_ELEMENT_OPTIONS} />
            </div>

            {errorMessage && (
              <p className="text-xs mb-4" style={{ color: "#ff6b6b" }}>
                {errorMessage}
              </p>
            )}

            <button
              onClick={handleSubmit}
              disabled={isProcessing || !stripe}
              className="btn-pill w-full mb-4"
              style={{
                width: "100%",
                borderColor: "var(--gold)",
                color: isProcessing ? "var(--muted)" : "var(--gold)",
                cursor: isProcessing ? "not-allowed" : "pointer",
              }}
              onMouseEnter={(e) => {
                if (!isProcessing) {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "var(--gold)";
                  (e.currentTarget as HTMLElement).style.color = "#0D0D0D";
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                (e.currentTarget as HTMLElement).style.color = isProcessing ? "var(--muted)" : "var(--gold)";
              }}
            >
              {isProcessing ? "Processing…" : `Pay $${(totalCents / 100).toLocaleString()}`}
            </button>

            <p
              className="text-center text-[10px] uppercase tracking-[0.1em]"
              style={{ color: "var(--muted)" }}
            >
              Powered by Stripe · Test mode · Card: 4242 4242 4242 4242
            </p>
          </>
        )}
      </motion.div>
    </>
  );
}
