"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Compute current time angles once at module level so lazy initializers share the same moment
function nowAngles() {
  const now = new Date();
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  const s = now.getSeconds();
  return { hour: h * 30 + m * 0.5, minute: m * 6 + s * 0.1, second: s * 6 };
}

export function WatchMini({
  accent,
  rotate,
}: {
  accent: string;
  rotate: boolean;
}) {
  // Start hands slightly behind current time so the inView spring only sweeps
  // a short arc (~20-45°) into place — avoids a full spinning rotation from 0°.
  const [hourDeg, setHourDeg] = useState(() => nowAngles().hour - 20);
  const [minuteDeg, setMinuteDeg] = useState(() => nowAngles().minute - 30);
  const [secondDeg, setSecondDeg] = useState(() => nowAngles().second - 45);
  const accSecRef = useRef(nowAngles().second);
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  // On scroll into view, spring hands to exact current time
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

  // Compute hand tip coordinates from degrees (0° = 12 o'clock, clockwise).
  // Animating x2/y2 directly on motion.line is the only reliable approach —
  // CSS transformOrigin on SVG elements is relative to the SVG viewport origin,
  // not the local translated coordinate, so rotate-based approaches misalign.
  const cx = 48, cy = 60;
  const tip = (deg: number, len: number) => {
    const r = (deg * Math.PI) / 180;
    return { x: cx + len * Math.sin(r), y: cy - len * Math.cos(r) };
  };
  const hTip = tip(hourDeg, 13);
  const mTip = tip(minuteDeg, 17);
  const sTip = tip(secondDeg, 18);
  const sBase = tip(secondDeg + 180, 5); // counterbalance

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

        {/* Hour hand */}
        <motion.line
          x1={cx} y1={cy}
          initial={{ x2: hTip.x, y2: hTip.y }}
          animate={{ x2: hTip.x, y2: hTip.y }}
          transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.1 }}
          stroke="white" strokeWidth="1.8" strokeLinecap="round"
        />

        {/* Minute hand */}
        <motion.line
          x1={cx} y1={cy}
          initial={{ x2: mTip.x, y2: mTip.y }}
          animate={{ x2: mTip.x, y2: mTip.y }}
          transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.2 }}
          stroke="white" strokeWidth="1.2" strokeLinecap="round"
        />

        {/* Second hand with counterbalance */}
        <motion.line
          initial={{ x1: sBase.x, y1: sBase.y, x2: sTip.x, y2: sTip.y }}
          animate={{ x1: sBase.x, y1: sBase.y, x2: sTip.x, y2: sTip.y }}
          transition={{ type: "spring", stiffness: 80, damping: 14, delay: 0.3 }}
          stroke={accent} strokeWidth="0.7" strokeLinecap="round"
        />

        {/* Center pivot */}
        <circle cx={cx} cy={cy} r="2" fill={accent} />

        {/* Bottom lug */}
        <rect x="34" y="92" width="28" height="28" rx="5" fill="rgba(255,255,255,0.06)" />
      </svg>
    </div>
  );
}
