"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export function WatchMini({
  accent,
  rotate,
}: {
  accent: string;
  rotate: boolean;
}) {
  const [hourDeg, setHourDeg] = useState(0);
  const [minuteDeg, setMinuteDeg] = useState(0);
  const [secondDeg, setSecondDeg] = useState(0);
  const accSecRef = useRef(0);
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  // Animate hands to current real time on scroll into view
  useEffect(() => {
    if (!inView) return;
    const now = new Date();
    const h = now.getHours() % 12;
    const m = now.getMinutes();
    const s = now.getSeconds();
    const sDeg = s * 6;
    setHourDeg(h * 30 + m * 0.5);
    setMinuteDeg(m * 6 + s * 0.1);
    setSecondDeg(sDeg);
    accSecRef.current = sDeg;
  }, [inView]);

  // Live ticking second hand when active card (rotate=true)
  useEffect(() => {
    if (!rotate || !inView) return;
    const interval = setInterval(() => {
      accSecRef.current += 6;
      setSecondDeg(accSecRef.current);
      const now = new Date();
      setMinuteDeg(now.getMinutes() * 6 + now.getSeconds() * 0.1);
    }, 1000);
    return () => clearInterval(interval);
  }, [rotate, inView]);

  return (
    <div ref={ref}>
      <svg width="96" height="120" viewBox="0 0 96 120" fill="none">
        {/* Top lug */}
        <rect x="34" y="0" width="28" height="28" rx="5" fill="rgba(255,255,255,0.06)" />
        {/* Case */}
        <rect x="20" y="24" width="56" height="72" rx="14" fill="rgba(255,255,255,0.08)" />
        {/* Dial */}
        <rect x="24" y="28" width="48" height="64" rx="12" fill="#080808" />
        {/* Bezel ring */}
        <circle cx="48" cy="60" r="22" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        {/* Hour markers */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          const r = 18;
          return (
            <line
              key={i}
              x1={48 + Math.sin(a) * r}
              y1={60 - Math.cos(a) * r}
              x2={48 + Math.sin(a) * (r - (i % 3 === 0 ? 4 : 2))}
              y2={60 - Math.cos(a) * (r - (i % 3 === 0 ? 4 : 2))}
              stroke={i % 3 === 0 ? accent : "rgba(255,255,255,0.2)"}
              strokeWidth={i % 3 === 0 ? 1.5 : 0.8}
            />
          );
        })}

        {/*
          Hands: each group is translated to watch center (48,60)
          so transformOrigin "0px 0px" = the pivot point exactly.
          Lines draw upward from (0,0) in local space.
        */}

        {/* Hour hand */}
        <motion.g
          transform="translate(48, 60)"
          style={{ transformOrigin: "0px 0px" }}
          animate={{ rotate: hourDeg }}
          transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.1 }}
        >
          <line x1="0" y1="0" x2="0" y2="-13" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        </motion.g>

        {/* Minute hand */}
        <motion.g
          transform="translate(48, 60)"
          style={{ transformOrigin: "0px 0px" }}
          animate={{ rotate: minuteDeg }}
          transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.2 }}
        >
          <line x1="0" y1="0" x2="0" y2="-17" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
        </motion.g>

        {/* Second hand (thin blade + short counterbalance) */}
        <motion.g
          transform="translate(48, 60)"
          style={{ transformOrigin: "0px 0px" }}
          animate={{ rotate: secondDeg }}
          transition={{ type: "spring", stiffness: 80, damping: 14, delay: 0.3 }}
        >
          <line x1="0" y1="5" x2="0" y2="-18" stroke={accent} strokeWidth="0.7" strokeLinecap="round" />
        </motion.g>

        {/* Center pivot */}
        <circle cx="48" cy="60" r="2" fill={accent} />

        {/* Bottom lug */}
        <rect x="34" y="92" width="28" height="28" rx="5" fill="rgba(255,255,255,0.06)" />
      </svg>
    </div>
  );
}
