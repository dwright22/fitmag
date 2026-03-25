"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const items = [
  "Sapphire Glass",
  "Swiss Movement",
  "100M Water Resistant",
  "Titanium Case",
  "5-Day Battery",
  "Sapphire Glass",
  "Swiss Movement",
  "100M Water Resistant",
  "Titanium Case",
  "5-Day Battery",
];

export default function Marquee() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ y: -40, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full overflow-hidden"
      style={{
        height: 56,
        background: "var(--surface)",
        borderTop: "0.5px solid rgba(201,168,76,0.3)",
        borderBottom: "0.5px solid rgba(201,168,76,0.3)",
      }}
    >
      <div className="marquee-track h-full flex items-center">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-0 whitespace-nowrap"
            style={{
              color: "var(--muted)",
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              paddingRight: 40,
            }}
          >
            <span style={{ color: "var(--gold)", marginRight: 40 }}>·</span>
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
