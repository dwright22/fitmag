// src/app/product/ProductClient.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Player } from "@remotion/player";
import { HeroWatchComposition } from "@/remotion/compositions/HeroWatch";
import { VARIANTS, PRODUCT_PRICE_DISPLAY } from "@/data/variants";
import { STRAPS, WINDERS, TRAVEL_TOOLS } from "@/data/accessories";
import type { Accessory } from "@/data/accessories";
import { useCart } from "@/context/CartContext";
import Navigation from "@/components/Navigation";

function AccessoryRow({ accessory }: { accessory: Accessory }) {
  const { addAccessory } = useCart();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "18px 0",
        borderBottom: "0.5px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Color swatch */}
      <div style={{
        width: 48, height: 48, borderRadius: 10, flexShrink: 0,
        background: `${accessory.accentColor}15`,
        border: `1px solid ${accessory.accentColor}40`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ width: 16, height: 16, borderRadius: "50%", background: accessory.accentColor, opacity: 0.8 }} />
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: 500, marginBottom: 2 }}>
          {accessory.name}
        </p>
        <p style={{ color: "var(--muted)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          {accessory.subtitle}
        </p>
      </div>

      {/* Price */}
      <p style={{ color: accessory.accentColor, fontSize: 13, fontWeight: 500, flexShrink: 0, marginRight: 16 }}>
        {accessory.priceDisplay}
      </p>

      {/* Button */}
      <button
        onClick={() => addAccessory(accessory)}
        className="btn-pill"
        style={{
          fontSize: 9, padding: "6px 14px", flexShrink: 0,
          borderColor: accessory.accentColor, color: accessory.accentColor, letterSpacing: "0.12em",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.backgroundColor = accessory.accentColor;
          (e.currentTarget as HTMLElement).style.color = "#0D0D0D";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
          (e.currentTarget as HTMLElement).style.color = accessory.accentColor;
        }}
      >
        Add
      </button>
    </motion.div>
  );
}

function useRealTimeHands() {
  const [hourDeg, setHourDeg] = useState(0);
  const [minuteDeg, setMinuteDeg] = useState(0);
  const [secondDeg, setSecondDeg] = useState(0);
  const accSecRef = useRef(0);

  useEffect(() => {
    const now = new Date();
    const h = now.getHours() % 12;
    const m = now.getMinutes();
    const s = now.getSeconds();
    const sDeg = s * 6;
    setHourDeg(h * 30 + m * 0.5);
    setMinuteDeg(m * 6 + s * 0.1);
    setSecondDeg(sDeg);
    accSecRef.current = sDeg;

    const interval = setInterval(() => {
      accSecRef.current += 6;
      setSecondDeg(accSecRef.current);
      const n = new Date();
      setMinuteDeg(n.getMinutes() * 6 + n.getSeconds() * 0.1);
      setHourDeg((n.getHours() % 12) * 30 + n.getMinutes() * 0.5);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return { hourDeg, minuteDeg, secondDeg };
}

export default function ProductClient() {
  const [selectedId, setSelectedId] = useState(0);
  const [qty, setQty] = useState(1);
  const { addItemWithQty } = useCart();
  const { hourDeg, minuteDeg, secondDeg } = useRealTimeHands();

  const selected = VARIANTS.find((v) => v.id === selectedId)!;

  const handleAddToCart = () => {
    addItemWithQty(selectedId, qty);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0D0D0D" }}>
      <Navigation />

      <div
        className="flex"
        style={{ minHeight: "100vh", paddingTop: 80, flexDirection: "column" }}
      >
        <div className="flex flex-1" style={{ flexDirection: "row" }}>

          {/* ── Left: Watch display ─────────────────── */}
          <div
            style={{
              width: "55%",
              position: "sticky",
              top: 80,
              height: "calc(100vh - 80px)",
              background: selected.bg,
              transition: "background 0.7s ease",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px 24px 32px",
            }}
          >
            {/* Ambient vignette */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)",
                pointerEvents: "none",
              }}
            />

            {/* Remotion player — hands pass real time via inputProps */}
            <div style={{ width: "100%", maxWidth: 520, position: "relative", zIndex: 1 }}>
              <Player
                component={HeroWatchComposition}
                durationInFrames={180}
                compositionWidth={1920}
                compositionHeight={1080}
                fps={30}
                loop
                autoPlay
                style={{ width: "100%", aspectRatio: "16/9", borderRadius: 16 }}
                controls={false}
                showVolumeControls={false}
                clickToPlay={false}
                acknowledgeRemotionLicense
                inputProps={{ hourDeg, minuteDeg, secondDeg }}
              />
            </div>

            {/* Variant selector */}
            <div
              className="flex gap-3 flex-wrap justify-center"
              style={{ marginTop: 28, zIndex: 1, position: "relative" }}
            >
              {VARIANTS.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedId(v.id)}
                  title={v.name}
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 12,
                    background: v.bg,
                    border: `2px solid ${v.id === selectedId ? v.accent : "rgba(255,255,255,0.08)"}`,
                    cursor: "pointer",
                    transition: "border-color 0.25s ease, transform 0.2s ease",
                    transform: v.id === selectedId ? "scale(1.1)" : "scale(1)",
                    boxShadow: v.id === selectedId ? `0 0 16px ${v.accent}40` : "none",
                  }}
                />
              ))}
            </div>

            {/* Selected variant label */}
            <p
              className="text-[11px] uppercase tracking-[0.15em]"
              style={{ color: "rgba(255,255,255,0.5)", marginTop: 10, zIndex: 1, position: "relative" }}
            >
              {selected.name} · {selected.strap}
            </p>
          </div>

          {/* ── Right: Product info ──────────────────── */}
          <div
            className="flex flex-col justify-center px-12 py-16"
            style={{ width: "45%" }}
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[11px] uppercase tracking-[0.2em] mb-4"
              style={{ color: "var(--muted)" }}
            >
              The Timepiece
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-bold text-white mb-4 leading-tight"
              style={{ fontSize: "clamp(40px, 4vw, 64px)" }}
            >
              ARCVS One
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-light mb-8"
              style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, maxWidth: 380 }}
            >
              Grade 5 titanium. Swiss movement. Built to outlast everything.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="font-bold mb-2"
              style={{ fontSize: "clamp(32px, 3vw, 48px)", color: "var(--gold)" }}
            >
              {PRODUCT_PRICE_DISPLAY}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="text-[11px] uppercase tracking-[0.15em] mb-8"
              style={{ color: "var(--muted)" }}
            >
              {selected.name} · {selected.strap}
            </motion.p>

            {/* Quantity selector */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="flex items-center gap-4 mb-6"
            >
              <p className="text-[11px] uppercase tracking-[0.15em]" style={{ color: "var(--muted)" }}>
                Qty
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  style={{
                    width: 32, height: 32, borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: qty <= 1 ? "rgba(255,255,255,0.2)" : "white",
                    background: "transparent", fontSize: 18,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: qty <= 1 ? "not-allowed" : "pointer",
                  }}
                >−</button>
                <span className="text-white text-base w-5 text-center">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(10, q + 1))}
                  disabled={qty >= 10}
                  style={{
                    width: 32, height: 32, borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: qty >= 10 ? "rgba(255,255,255,0.2)" : "white",
                    background: "transparent", fontSize: 18,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: qty >= 10 ? "not-allowed" : "pointer",
                  }}
                >+</button>
              </div>
            </motion.div>

            {/* Add to Cart */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              <button
                onClick={handleAddToCart}
                className="btn-pill"
                style={{ borderColor: "var(--gold)", color: "var(--gold)", fontSize: 12, padding: "14px 40px" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "var(--gold)";
                  (e.currentTarget as HTMLElement).style.color = "#0D0D0D";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "var(--gold)";
                }}
              >
                Add to Cart
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.9 }}
              className="text-[10px] uppercase tracking-[0.12em] mt-5"
              style={{ color: "var(--muted)" }}
            >
              Free worldwide shipping · 2-year warranty
            </motion.p>
          </div>
        </div>

        {/* ── Accessories section ──────────────────── */}
        <div style={{ background: "#0D0D0D", padding: "80px 0 100px" }}>
          <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 48px" }}>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{ color: "var(--muted)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 8 }}
            >
              Complete Your Collection
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{ color: "white", fontSize: "clamp(24px, 2.5vw, 36px)", fontWeight: 700, marginBottom: 48 }}
            >
              Accessories & Straps
            </motion.h2>

            {/* Straps */}
            <p style={{ color: "var(--gold)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 8 }}>
              Straps
            </p>
            {STRAPS.map((a) => <AccessoryRow key={a.id} accessory={a} />)}

            {/* Winders */}
            <p style={{ color: "var(--gold)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.2em", marginTop: 48, marginBottom: 8 }}>
              Winders & Cases
            </p>
            {WINDERS.map((a) => <AccessoryRow key={a.id} accessory={a} />)}

            {/* Travel & Tools */}
            <p style={{ color: "var(--gold)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.2em", marginTop: 48, marginBottom: 8 }}>
              Travel & Tools
            </p>
            {TRAVEL_TOOLS.map((a) => <AccessoryRow key={a.id} accessory={a} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
