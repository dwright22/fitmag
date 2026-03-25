"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { VARIANTS } from "@/data/variants";
import { STRAPS, WINDERS, TRAVEL_TOOLS } from "@/data/accessories";
import { WatchMini } from "@/components/WatchMini";
import { AccessoryCard } from "@/components/AccessoryCard";
import { CategoryRow } from "@/components/CategoryRow";

function WatchCard({
  variant,
  index,
  inView,
}: {
  variant: (typeof VARIANTS)[number];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
      style={{ flexShrink: 0 }}
    >
      <Link href="/product" style={{ textDecoration: "none" }}>
        <motion.div
          whileHover={{ y: -6 }}
          style={{
            width: 220,
            height: 310,
            borderRadius: 20,
            background: variant.bg,
            border: "1px solid rgba(255,255,255,0.07)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            position: "relative",
            overflow: "hidden",
            cursor: "pointer",
            boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
            transition: "border-color 0.3s ease, box-shadow 0.3s ease",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = `${variant.accent}40`;
            el.style.boxShadow = `0 8px 40px rgba(0,0,0,0.6), 0 0 32px ${variant.accent}20`;
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = "rgba(255,255,255,0.07)";
            el.style.boxShadow = "0 4px 24px rgba(0,0,0,0.4)";
          }}
        >
          <WatchMini accent={variant.accent} rotate={false} />

          <div style={{ textAlign: "center" }}>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
              {variant.name}
            </p>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              {variant.strap}
            </p>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              color: variant.accent,
              fontSize: 10,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              opacity: 0.8,
            }}
          >
            View watch
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

function Section({
  title,
  eyebrow,
  viewAllHref,
  children,
}: {
  title: string;
  eyebrow?: string;
  viewAllHref?: string;
  children: (inView: boolean) => React.ReactNode;
}) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  return (
    <div ref={ref}>
      <CategoryRow title={title} eyebrow={eyebrow} viewAllHref={viewAllHref} inView={inView}>
        {children(inView)}
      </CategoryRow>
    </div>
  );
}

export default function CollectionContent() {
  return (
    <div
      style={{
        background: "#0D0D0D",
        paddingTop: 56,
        paddingBottom: 80,
      }}
    >
      {/* Watches */}
      <Section title="Watches" eyebrow="The Timepiece" viewAllHref="/product">
        {(inView) =>
          VARIANTS.map((v, i) => (
            <WatchCard key={v.id} variant={v} index={i} inView={inView} />
          ))
        }
      </Section>

      {/* Straps */}
      <Section title="Straps & Bracelets" eyebrow="The Strap" viewAllHref="#">
        {(inView) =>
          STRAPS.map((a, i) => (
            <AccessoryCard key={a.id} accessory={a} index={i} inView={inView} />
          ))
        }
      </Section>

      {/* Winders */}
      <Section title="Winders & Cases" eyebrow="The Display" viewAllHref="#">
        {(inView) =>
          WINDERS.map((a, i) => (
            <AccessoryCard key={a.id} accessory={a} index={i} inView={inView} />
          ))
        }
      </Section>

      {/* Travel & Tools */}
      <Section title="Travel & Tools" eyebrow="The Essentials" viewAllHref="#">
        {(inView) =>
          TRAVEL_TOOLS.map((a, i) => (
            <AccessoryCard key={a.id} accessory={a} index={i} inView={inView} />
          ))
        }
      </Section>
    </div>
  );
}
