"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Footer() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
      className="w-full px-8 py-10 flex items-center justify-between"
      style={{
        background: "#0D0D0D",
        borderTop: "0.5px solid rgba(201,168,76,0.2)",
      }}
    >
      {/* Wordmark */}
      <span
        className="text-white font-bold text-xs uppercase"
        style={{ letterSpacing: "0.25em" }}
      >
        ARCVS
      </span>

      {/* Copyright */}
      <span
        className="text-[10px] uppercase tracking-[0.15em]"
        style={{ color: "var(--muted)" }}
      >
        © {new Date().getFullYear()} ARCVS. All rights reserved.
      </span>

      {/* Social links */}
      <div className="flex items-center gap-5">
        <SocialLink href="#" label="Instagram">
          <InstagramIcon />
        </SocialLink>
        <SocialLink href="#" label="X / Twitter">
          <TwitterIcon />
        </SocialLink>
      </div>
    </motion.footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="transition-opacity duration-200"
      style={{ color: "var(--muted)", opacity: 0.6 }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.6")}
    >
      {children}
    </a>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
