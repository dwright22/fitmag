"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const links = [
  { label: "Shop", href: "#" },
  { label: "Collection", href: "/collection" },
  { label: "About", href: "#" },
  { label: "Journal", href: "#" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const { items, open } = useCart();
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
      style={{
        background: scrolled ? "rgba(14,14,14,0.82)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
        transition: "background 0.4s ease, backdrop-filter 0.4s ease",
      }}
    >
      {/* Wordmark */}
      <Link
        href="/"
        className="text-white font-bold uppercase select-none"
        style={{ letterSpacing: "0.25em", fontSize: 14, textDecoration: "none" }}
      >
        ARCVS
      </Link>

      {/* Links + cart */}
      <div className="flex items-center gap-8">
        {links.map((link) => (
          <NavLink key={link.label} label={link.label} href={link.href} scrolled={scrolled} />
        ))}

        {/* Cart icon */}
        <button
          onClick={open}
          className="relative flex items-center justify-center"
          aria-label={`Cart${itemCount > 0 ? ` (${itemCount} item)` : ""}`}
          style={{ color: "rgba(255,255,255,0.7)", transition: "color 0.2s" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "white")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)")}
        >
          <CartIcon />
          {itemCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              style={{
                position: "absolute",
                top: -6,
                right: -6,
                width: 16,
                height: 16,
                borderRadius: "50%",
                background: "var(--gold)",
                color: "#0D0D0D",
                fontSize: 9,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {itemCount}
            </motion.span>
          )}
        </button>
      </div>
    </motion.nav>
  );
}

function NavLink({ label, href, scrolled }: { label: string; href: string; scrolled: boolean }) {
  const isRoute = href !== "#";
  const className = "relative group text-white text-xs font-light tracking-[0.1em] uppercase";
  const style = { opacity: scrolled ? 1 : 0.7, transition: "opacity 0.4s ease", textDecoration: "none" as const };
  const underline = (
    <span
      className="absolute -bottom-0.5 left-0 h-px w-0 group-hover:w-full"
      style={{ backgroundColor: "var(--gold)", transition: "width 0.25s ease" }}
    />
  );

  if (isRoute) {
    return (
      <Link href={href} className={className} style={style}>
        {label}
        {underline}
      </Link>
    );
  }

  return (
    <a href={href} className={className} style={style}>
      {label}
      {underline}
    </a>
  );
}

function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}
