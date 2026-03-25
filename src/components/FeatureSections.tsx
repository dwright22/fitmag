"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const features: { label: string; headline: string; body: string; side: "left" | "right"; bg: string; visual: React.ReactNode }[] = [
  {
    label: "Crystal Clear",
    headline: "Sapphire,\nunbothered.",
    body: "Anti-reflective sapphire crystal resists scratches from anything short of a diamond. Built to last as long as your memories.",
    side: "left",
    bg: "#0D0D0D",
    visual: <SapphireVisual />,
  },
  {
    label: "Swiss Precision",
    headline: "Every second\ncounted.",
    body: "A certified Swiss automatic movement beats at 28,800 vibrations per hour — accuracy you can feel on your wrist.",
    side: "right",
    bg: "#101010",
    visual: <MovementVisual />,
  },
  {
    label: "Built Different",
    headline: "Grade 5\ntitanium.",
    body: "Aerospace-grade titanium case — 40% lighter than steel, twice as strong. You'll forget you're wearing it.",
    side: "left",
    bg: "#0D0D0D",
    visual: <TitaniumVisual />,
  },
];

export default function FeatureSections() {
  return (
    <>
      {features.map((f, i) => (
        <FeatureBlock key={i} {...f} index={i} />
      ))}
    </>
  );
}

function FeatureBlock({
  label,
  headline,
  body,
  side,
  bg,
  visual,
  index,
}: {
  label: string;
  headline: string;
  body: string;
  side: "left" | "right";
  bg: string;
  visual: React.ReactNode;
  index: number;
}) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const isLeft = side === "left";

  return (
    <section
      ref={ref}
      className="w-full flex items-center"
      style={{
        minHeight: "100vh",
        background: bg,
        flexDirection: isLeft ? "row" : "row-reverse",
      }}
    >
      {/* Image side */}
      <motion.div
        className="relative overflow-hidden"
        style={{ width: "60%", height: "100vh" }}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="w-full h-full flex items-center justify-center" style={{ background: "#0a0a0a" }}>
          {visual}
        </div>
        {/* Parallax shimmer */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isLeft
              ? "linear-gradient(to right, transparent 80%, rgba(13,13,13,0.6) 100%)"
              : "linear-gradient(to left, transparent 80%, rgba(13,13,13,0.6) 100%)",
            pointerEvents: "none",
          }}
        />
      </motion.div>

      {/* Copy side */}
      <div
        className="flex flex-col justify-center px-16"
        style={{ width: "40%" }}
      >
        <motion.p
          initial={{ opacity: 0, x: -16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="text-[11px] uppercase tracking-[0.2em] mb-4"
          style={{ color: "var(--muted)" }}
        >
          {label}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          className="font-bold text-white leading-tight mb-6 whitespace-pre-line"
          style={{ fontSize: "clamp(36px, 3.5vw, 56px)" }}
        >
          {headline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
          className="font-light leading-relaxed"
          style={{
            fontSize: 16,
            color: "rgba(255,255,255,0.55)",
            maxWidth: 340,
          }}
        >
          {body}
        </motion.p>
      </div>
    </section>
  );
}

/* ─── Visual components — SVG macro shots ─── */

function SapphireVisual() {
  return (
    <svg width="360" height="360" viewBox="0 0 360 360" fill="none">
      {/* Crystal representation */}
      <circle cx="180" cy="180" r="140" fill="#080808" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <circle cx="180" cy="180" r="120" fill="none" stroke="rgba(201,168,76,0.15)" strokeWidth="0.5" />
      <circle cx="180" cy="180" r="90" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      {/* Refraction lines */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={180 + Math.cos(angle) * 30}
            y1={180 + Math.sin(angle) * 30}
            x2={180 + Math.cos(angle) * 130}
            y2={180 + Math.sin(angle) * 130}
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="0.5"
          />
        );
      })}
      {/* Specular highlight */}
      <ellipse cx="140" cy="130" rx="40" ry="20" fill="rgba(255,255,255,0.06)" />
      <ellipse cx="145" cy="128" rx="18" ry="8" fill="rgba(255,255,255,0.1)" />
      {/* Center gem */}
      <polygon
        points="180,80 220,150 200,240 160,240 140,150"
        fill="rgba(168,178,189,0.08)"
        stroke="rgba(168,178,189,0.2)"
        strokeWidth="0.5"
      />
      <text x="180" y="310" textAnchor="middle" fill="rgba(255,255,255,0.15)" fontSize="10" letterSpacing="6" fontFamily="Inter, sans-serif">SAPPHIRE CRYSTAL</text>
    </svg>
  );
}

function MovementVisual() {
  return (
    <svg width="360" height="360" viewBox="0 0 360 360" fill="none">
      {/* Movement rotor */}
      <circle cx="180" cy="180" r="150" fill="#0a0a0a" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      {/* Gear teeth outer */}
      {Array.from({ length: 32 }).map((_, i) => {
        const a = (i * (360 / 32) * Math.PI) / 180;
        const r1 = 145, r2 = 155;
        return (
          <line
            key={i}
            x1={180 + Math.cos(a) * r1}
            y1={180 + Math.sin(a) * r1}
            x2={180 + Math.cos(a) * r2}
            y2={180 + Math.sin(a) * r2}
            stroke="rgba(201,168,76,0.25)"
            strokeWidth="2"
          />
        );
      })}
      <circle cx="180" cy="180" r="120" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      {/* Inner mechanical detail */}
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i * 60 * Math.PI) / 180;
        return (
          <circle
            key={i}
            cx={180 + Math.cos(a) * 72}
            cy={180 + Math.sin(a) * 72}
            r="12"
            fill="#111"
            stroke="rgba(201,168,76,0.2)"
            strokeWidth="1"
          />
        );
      })}
      <circle cx="180" cy="180" r="30" fill="#111" stroke="rgba(201,168,76,0.3)" strokeWidth="1" />
      <circle cx="180" cy="180" r="8" fill="#C9A84C" opacity="0.6" />
      <text x="180" y="310" textAnchor="middle" fill="rgba(255,255,255,0.15)" fontSize="10" letterSpacing="6" fontFamily="Inter, sans-serif">SWISS MOVEMENT</text>
    </svg>
  );
}

function TitaniumVisual() {
  return (
    <svg width="360" height="360" viewBox="0 0 360 360" fill="none">
      {/* Case cross-section */}
      <rect x="80" y="80" width="200" height="200" rx="40" fill="#111" stroke="rgba(168,178,189,0.15)" strokeWidth="1" />
      {/* Brushed texture lines */}
      {Array.from({ length: 20 }).map((_, i) => (
        <line
          key={i}
          x1="80"
          y1={90 + i * 10}
          x2="280"
          y2={90 + i * 10}
          stroke="rgba(168,178,189,0.04)"
          strokeWidth="0.5"
        />
      ))}
      {/* Inner cutout */}
      <rect x="110" y="110" width="140" height="140" rx="28" fill="#0a0a0a" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      {/* Lug details */}
      <rect x="80" y="60" width="40" height="20" rx="6" fill="#111" stroke="rgba(168,178,189,0.1)" strokeWidth="0.5" />
      <rect x="240" y="60" width="40" height="20" rx="6" fill="#111" stroke="rgba(168,178,189,0.1)" strokeWidth="0.5" />
      <rect x="80" y="280" width="40" height="20" rx="6" fill="#111" stroke="rgba(168,178,189,0.1)" strokeWidth="0.5" />
      <rect x="240" y="280" width="40" height="20" rx="6" fill="#111" stroke="rgba(168,178,189,0.1)" strokeWidth="0.5" />
      {/* Ti marking */}
      <text x="180" y="188" textAnchor="middle" fill="rgba(168,178,189,0.3)" fontSize="32" fontWeight="700" fontFamily="Inter, sans-serif">Ti</text>
      <text x="180" y="310" textAnchor="middle" fill="rgba(255,255,255,0.15)" fontSize="10" letterSpacing="6" fontFamily="Inter, sans-serif">GRADE 5 TITANIUM</text>
    </svg>
  );
}
