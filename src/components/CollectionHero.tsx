"use client";

import { motion } from "framer-motion";

export default function CollectionHero() {
  return (
    <section
      style={{
        minHeight: "42vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #0D0D0D 55%, #1a1208 100%)",
        paddingTop: 100,
        paddingBottom: 64,
      }}
    >
      {/* Ambient gold radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 60% 40%, rgba(201,168,76,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Bottom fade */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          background: "linear-gradient(to bottom, transparent, #0D0D0D)",
          pointerEvents: "none",
        }}
      />

      <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            color: "var(--gold)",
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          ARCVS
        </motion.p>

        {/* Gold accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            width: 40,
            height: 1,
            background: "var(--gold)",
            margin: "0 auto 20px",
            transformOrigin: "left",
            opacity: 0.6,
          }}
        />

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          style={{
            color: "white",
            fontSize: "clamp(44px, 6vw, 80px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            marginBottom: 20,
          }}
        >
          The Collection
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: "clamp(14px, 1.5vw, 17px)",
            fontWeight: 300,
            letterSpacing: "0.04em",
            lineHeight: 1.6,
            maxWidth: 480,
            margin: "0 auto",
          }}
        >
          Timepieces, straps, and the craft of wearing well.
        </motion.p>
      </div>
    </section>
  );
}
