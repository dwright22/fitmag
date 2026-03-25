"use client";

import { motion } from "framer-motion";

interface CategoryRowProps {
  title: string;
  eyebrow?: string;
  viewAllHref?: string;
  inView: boolean;
  children: React.ReactNode;
}

export function CategoryRow({ title, eyebrow, viewAllHref, inView, children }: CategoryRowProps) {
  return (
    <section style={{ paddingBottom: 64 }}>
      {/* Header */}
      <div
        className="flex items-end justify-between px-8 mb-8"
        style={{ maxWidth: 1400, margin: "0 auto 32px" }}
      >
        <div>
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4 }}
              style={{
                color: "var(--muted)",
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05 }}
            style={{
              color: "white",
              fontSize: "clamp(22px, 2.5vw, 32px)",
              fontWeight: 600,
              letterSpacing: "-0.01em",
              lineHeight: 1.1,
            }}
          >
            {title}
          </motion.h2>
        </div>

        {viewAllHref && (
          <motion.a
            href={viewAllHref}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            style={{
              color: "var(--muted)",
              fontSize: 11,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 4,
              transition: "color 0.2s ease",
              flexShrink: 0,
              marginLeft: 24,
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--muted)")}
          >
            View All
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>
        )}
      </div>

      {/* Horizontal scroll track */}
      <div
        className="overflow-x-auto scroll-track snap-x snap-mandatory"
        style={{ paddingBottom: 8 }}
      >
        <div
          style={{
            display: "flex",
            gap: 16,
            paddingLeft: 32,
            paddingRight: 32,
            paddingBottom: 8,
          }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
