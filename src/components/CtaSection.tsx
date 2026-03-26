"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function CtaSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* Ken Burns background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #1a1208 0%, #0d1520 50%, #0d0d0d 100%)",
        }}
      >
        {/* Atmospheric SVG scene — watch on wrist suggestion */}
        <AtmosphericScene />

        {/* Ken Burns zoom */}
        <div
          className={inView ? "ken-burns" : ""}
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 70% 40%, rgba(201,168,76,0.06) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Bottom gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(13,13,13,0.9) 0%, rgba(13,13,13,0.3) 40%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full pb-24 pt-40 px-6 text-center" style={{ minHeight: "100vh" }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-bold text-white mb-8"
          style={{ fontSize: "clamp(48px, 6vw, 72px)" }}
        >
          Available now.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        >
          <button className="btn-pill btn-pill-gold">Shop Collection</button>
        </motion.div>
      </div>
    </section>
  );
}

function ctaNowAngles() {
  const now = new Date();
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  const s = now.getSeconds();
  return { hour: h * 30 + m * 0.5, minute: m * 6 + s * 0.1, second: s * 6 };
}

function AtmosphericScene() {
  // Same short-arc calibration: start slightly behind real time so the
  // inView spring feels like a watch "ticking into position", not spinning.
  const [hourDeg, setHourDeg] = useState(() => ctaNowAngles().hour - 20);
  const [minuteDeg, setMinuteDeg] = useState(() => ctaNowAngles().minute - 30);
  const [secondDeg, setSecondDeg] = useState(() => ctaNowAngles().second - 45);
  const accSecRef = useRef(ctaNowAngles().second);
  const { ref: inViewRef, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  // Spring to exact current time on scroll into view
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

  // Live ticking once in view
  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      accSecRef.current += 6;
      setSecondDeg(accSecRef.current);
      const now = new Date();
      setMinuteDeg(now.getMinutes() * 6 + now.getSeconds() * 0.1);
      setHourDeg((now.getHours() % 12) * 30 + now.getMinutes() * 0.5);
    }, 1000);
    return () => clearInterval(interval);
  }, [inView]);

  // Watch center in local coords (after translate(820,390) rotate(-12))
  const cx = 80, cy = 100;

  // Animate x2/y2 directly — same reason as WatchMini: CSS transformOrigin
  // on SVG elements is viewport-relative, so nested translate+rotate misaligns.
  const tip = (deg: number, len: number) => {
    const r = (deg * Math.PI) / 180;
    return { x: cx + len * Math.sin(r), y: cy - len * Math.cos(r) };
  };
  const hTip = tip(hourDeg, 28);
  const hBase = tip(hourDeg + 180, 6);
  const mTip = tip(minuteDeg, 38);
  const mBase = tip(minuteDeg + 180, 6);
  const sTip = tip(secondDeg, 42);
  const sBase = tip(secondDeg + 180, 12);

  return (
    <svg
      ref={inViewRef}
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <linearGradient id="watchGloss" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.15" />
          <stop offset="40%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Wrist suggestion — blurred organic shape */}
      <ellipse cx="900" cy="500" rx="320" ry="160" fill="rgba(40,30,15,0.4)" />
      <ellipse cx="900" cy="490" rx="280" ry="130" fill="rgba(50,38,18,0.5)" />

      {/* Watch on wrist */}
      <g transform="translate(820, 390) rotate(-12)">
        {/* Strap */}
        <rect x="55" y="-20" width="50" height="50" rx="8" fill="#1a1208" />
        <rect x="55" y="170" width="50" height="50" rx="8" fill="#1a1208" />
        {/* Case */}
        <rect x="20" y="25" width="120" height="150" rx="24" fill="#1e1a12" stroke="rgba(201,168,76,0.2)" strokeWidth="1" />
        {/* Face */}
        <rect x="28" y="33" width="104" height="134" rx="20" fill="#080808" />
        {/* Hour markers */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          const r = 46;
          return (
            <line
              key={i}
              x1={cx + Math.sin(a) * r}
              y1={cy - Math.cos(a) * r}
              x2={cx + Math.sin(a) * (r - (i % 3 === 0 ? 8 : 4))}
              y2={cy - Math.cos(a) * (r - (i % 3 === 0 ? 8 : 4))}
              stroke={i % 3 === 0 ? "#C9A84C" : "rgba(255,255,255,0.25)"}
              strokeWidth={i % 3 === 0 ? 2 : 1}
            />
          );
        })}

        {/* Hour hand */}
        <motion.line
          initial={{ x1: hBase.x, y1: hBase.y, x2: hTip.x, y2: hTip.y }}
          animate={{ x1: hBase.x, y1: hBase.y, x2: hTip.x, y2: hTip.y }}
          transition={{ type: "spring", stiffness: 50, damping: 16, delay: 0.2 }}
          stroke="white" strokeWidth="2.5" strokeLinecap="round"
        />

        {/* Minute hand */}
        <motion.line
          initial={{ x1: mBase.x, y1: mBase.y, x2: mTip.x, y2: mTip.y }}
          animate={{ x1: mBase.x, y1: mBase.y, x2: mTip.x, y2: mTip.y }}
          transition={{ type: "spring", stiffness: 50, damping: 16, delay: 0.35 }}
          stroke="white" strokeWidth="1.5" strokeLinecap="round"
        />

        {/* Second hand */}
        <motion.line
          initial={{ x1: sBase.x, y1: sBase.y, x2: sTip.x, y2: sTip.y }}
          animate={{ x1: sBase.x, y1: sBase.y, x2: sTip.x, y2: sTip.y }}
          transition={{ type: "spring", stiffness: 80, damping: 14, delay: 0.5 }}
          stroke="#C9A84C" strokeWidth="0.9" strokeLinecap="round"
        />

        {/* Center pivot */}
        <circle cx={cx} cy={cy} r="3.5" fill="#C9A84C" />

        {/* Reflection overlay */}
        <rect x="28" y="33" width="104" height="134" rx="20" fill="url(#watchGloss)" opacity="0.4" />
      </g>

      {/* Golden hour light rays */}
      <g opacity="0.08">
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={i}
            x1={1200 + i * 20}
            y1="0"
            x2={700 + i * 30}
            y2="900"
            stroke="#C9A84C"
            strokeWidth="60"
          />
        ))}
      </g>

      {/* Bokeh circles — out of focus background */}
      {[
        { cx: 200, cy: 150, r: 60, o: 0.04 },
        { cx: 1200, cy: 200, r: 80, o: 0.03 },
        { cx: 1300, cy: 700, r: 100, o: 0.04 },
        { cx: 100, cy: 750, r: 70, o: 0.03 },
        { cx: 600, cy: 100, r: 50, o: 0.04 },
      ].map((b, i) => (
        <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill={`rgba(201,168,76,${b.o})`} style={{ filter: "blur(20px)" }} />
      ))}
    </svg>
  );
}
