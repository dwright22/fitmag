"use client";

import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import type { Accessory } from "@/data/accessories";

function StrapIcon({ color }: { color: string }) {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      {/* Top strap section */}
      <rect x="18" y="4" width="20" height="22" rx="6" fill="rgba(255,255,255,0.04)" stroke={color} strokeWidth="1.2" />
      <line x1="22" y1="10" x2="34" y2="10" stroke={color} strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="22" y1="14" x2="34" y2="14" stroke={color} strokeWidth="0.8" strokeOpacity="0.5" />
      <line x1="22" y1="18" x2="34" y2="18" stroke={color} strokeWidth="0.8" strokeOpacity="0.5" />
      {/* Buckle */}
      <rect x="20" y="30" width="16" height="10" rx="3" fill="rgba(255,255,255,0.04)" stroke={color} strokeWidth="1.2" />
      <circle cx="28" cy="35" r="2" fill={color} fillOpacity="0.6" />
      {/* Bottom strap */}
      <rect x="18" y="44" width="20" height="8" rx="4" fill="rgba(255,255,255,0.04)" stroke={color} strokeWidth="1.2" />
    </svg>
  );
}

function WinderIcon({ color }: { color: string }) {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      {/* Outer ring */}
      <circle cx="28" cy="28" r="22" fill="rgba(255,255,255,0.03)" stroke={color} strokeWidth="1.2" />
      {/* Inner ring */}
      <circle cx="28" cy="28" r="14" fill="rgba(255,255,255,0.04)" stroke={color} strokeWidth="0.8" strokeOpacity="0.5" />
      {/* Rotor spokes */}
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={28 + Math.cos(rad) * 14}
            y1={28 + Math.sin(rad) * 14}
            x2={28 + Math.cos(rad) * 20}
            y2={28 + Math.sin(rad) * 20}
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        );
      })}
      {/* Center hub */}
      <circle cx="28" cy="28" r="4" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1" />
      <circle cx="28" cy="28" r="2" fill={color} />
    </svg>
  );
}

function TravelIcon({ color }: { color: string }) {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      {/* Case body */}
      <rect x="8" y="16" width="40" height="28" rx="6" fill="rgba(255,255,255,0.03)" stroke={color} strokeWidth="1.2" />
      {/* Lid line */}
      <line x1="8" y1="26" x2="48" y2="26" stroke={color} strokeWidth="0.8" strokeOpacity="0.5" />
      {/* Handle */}
      <path d="M20 16 Q20 10 28 10 Q36 10 36 16" stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Latch */}
      <rect x="24" y="24" width="8" height="6" rx="2" fill="rgba(255,255,255,0.04)" stroke={color} strokeWidth="1" />
      {/* Watch silhouette inside */}
      <circle cx="22" cy="36" r="5" fill="none" stroke={color} strokeWidth="0.8" strokeOpacity="0.4" />
      <circle cx="34" cy="36" r="5" fill="none" stroke={color} strokeWidth="0.8" strokeOpacity="0.4" />
    </svg>
  );
}

function AccessoryIcon({ category, color }: { category: Accessory["category"]; color: string }) {
  if (category === "straps") return <StrapIcon color={color} />;
  if (category === "winders") return <WinderIcon color={color} />;
  return <TravelIcon color={color} />;
}

export function AccessoryCard({
  accessory,
  index,
  inView,
}: {
  accessory: Accessory;
  index: number;
  inView: boolean;
}) {
  // TODO: implement accessory cart — for now just opens the drawer
  const { open } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      style={{
        width: 220,
        minHeight: 300,
        borderRadius: 20,
        background: `linear-gradient(145deg, rgba(28,28,28,0.95) 0%, rgba(14,14,14,0.98) 100%)`,
        border: `1px solid rgba(255,255,255,0.06)`,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "24px 20px 20px",
        gap: 10,
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = `${accessory.accentColor}30`;
        el.style.boxShadow = `0 8px 40px rgba(0,0,0,0.6), 0 0 24px ${accessory.accentColor}18`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.06)";
        el.style.boxShadow = "0 4px 24px rgba(0,0,0,0.4)";
      }}
    >
      {/* Subtle accent gradient in background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 100,
          background: `radial-gradient(ellipse at 50% 0%, ${accessory.accentColor}0a 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Badge */}
      {accessory.badge && (
        <div
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            background: accessory.accentColor === "#C9A84C" ? "var(--gold)" : "var(--silver)",
            color: "#0D0D0D",
            fontSize: 8,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "3px 8px",
            borderRadius: 9999,
          }}
        >
          {accessory.badge}
        </div>
      )}

      {/* Icon */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 16,
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 4,
        }}
      >
        <AccessoryIcon category={accessory.category} color={accessory.accentColor} />
      </div>

      {/* Name */}
      <p
        style={{
          color: "rgba(255,255,255,0.9)",
          fontSize: 13,
          fontWeight: 500,
          textAlign: "center",
          letterSpacing: "0.02em",
          lineHeight: 1.3,
        }}
      >
        {accessory.name}
      </p>

      {/* Subtitle */}
      <p
        style={{
          color: "var(--muted)",
          fontSize: 10,
          textAlign: "center",
          letterSpacing: "0.08em",
          lineHeight: 1.4,
          textTransform: "uppercase",
        }}
      >
        {accessory.subtitle}
      </p>

      {/* Material */}
      <p
        style={{
          color: accessory.accentColor,
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: "0.05em",
          marginTop: 2,
        }}
      >
        {accessory.priceDisplay}
      </p>

      {/* Compatibility */}
      {accessory.compatibility && (
        <p
          style={{
            color: "rgba(255,255,255,0.2)",
            fontSize: 9,
            textAlign: "center",
            letterSpacing: "0.05em",
            lineHeight: 1.4,
          }}
        >
          {accessory.compatibility}
        </p>
      )}

      {/* Add to Cart */}
      <button
        onClick={open}
        className="btn-pill"
        style={{
          fontSize: 9,
          padding: "6px 16px",
          borderColor: accessory.accentColor,
          color: accessory.accentColor,
          letterSpacing: "0.15em",
          marginTop: "auto",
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
        Add to Cart
      </button>
    </motion.div>
  );
}
