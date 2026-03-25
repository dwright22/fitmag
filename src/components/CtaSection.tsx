"use client";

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

function AtmosphericScene() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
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
          const cx = 80, cy = 100, r = 46;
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
        <line x1="80" y1="100" x2="80" y2="66" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="80" y1="100" x2="100" y2="72" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="80" y1="100" x2="68" y2="124" stroke="#C9A84C" strokeWidth="0.8" strokeLinecap="round" />
        <circle cx="80" cy="100" r="3" fill="#C9A84C" />
        {/* Reflection */}
        <rect x="28" y="33" width="104" height="134" rx="20" fill="url(#watchGloss)" opacity="0.4" />
        <defs>
          <linearGradient id="watchGloss" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.15" />
            <stop offset="40%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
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
