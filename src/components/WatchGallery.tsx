"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Player, type PlayerRef } from "@remotion/player";
import { WatchDialTransitionComposition } from "@/remotion/compositions/DialTransition";
import { VARIANTS } from "@/data/variants";
import { WatchMini } from "@/components/WatchMini";
import { useCart } from "@/context/CartContext";

export default function WatchGallery() {
  const [active, setActive] = useState(0);
  const [prevActive, setPrevActive] = useState(0);
  const playerRef = useRef<PlayerRef>(null);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { addItem } = useCart();

  const handleSelect = (id: number) => {
    if (id === active) return;
    setPrevActive(active);
    setActive(id);
    playerRef.current?.seekTo(0);
    playerRef.current?.play();
  };

  const current = VARIANTS[active];
  const previous = VARIANTS[prevActive];

  return (
    <section
      ref={ref}
      className="w-full py-24 px-8"
      style={{ background: "#0D0D0D" }}
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-center text-[11px] uppercase tracking-[0.2em] mb-16"
        style={{ color: "var(--muted)" }}
      >
        Dial Variants
      </motion.p>

      <div className="flex items-center justify-center gap-4 flex-wrap">
        {VARIANTS.map((v, i) => (
          <VariantCard
            key={v.id}
            variant={v}
            isActive={active === v.id}
            index={i}
            inView={inView}
            onSelect={() => handleSelect(v.id)}
            onAddToCart={() => addItem(v.id)}
          />
        ))}
      </div>

      <div style={{ position: "absolute", pointerEvents: "none", opacity: 0, width: 0, height: 0, overflow: "hidden" }}>
        <Player
          ref={playerRef}
          component={WatchDialTransitionComposition}
          durationInFrames={30}
          compositionWidth={480}
          compositionHeight={600}
          fps={30}
          controls={false}
          showVolumeControls={false}
          clickToPlay={false}
          acknowledgeRemotionLicense
          inputProps={{
            fromColor: previous.fromColor,
            toColor: current.toColor,
            fromAccent: previous.fromAccent,
            toAccent: current.toAccent,
          }}
        />
      </div>
    </section>
  );
}

function VariantCard({
  variant,
  isActive,
  index,
  inView,
  onSelect,
  onAddToCart,
}: {
  variant: (typeof VARIANTS)[number];
  isActive: boolean;
  index: number;
  inView: boolean;
  onSelect: () => void;
  onAddToCart: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
      whileHover={{ y: isActive ? 0 : -6 }}
      onClick={onSelect}
      style={{
        width: 220,
        height: 310,
        borderRadius: 20,
        background: variant.bg,
        border: `1px solid rgba(255,255,255,${isActive ? 0.12 : 0.05})`,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        position: "relative",
        overflow: "hidden",
        scale: isActive ? 1.04 : 0.97,
        opacity: isActive ? 1 : 0.55,
        transition: "opacity 0.3s ease, scale 0.3s ease",
        boxShadow: isActive
          ? `0 0 40px rgba(201,168,76,0.2), 0 0 80px rgba(201,168,76,0.08)`
          : "none",
      }}
    >
      <WatchMini accent={variant.accent} rotate={isActive} />

      <div className="text-center">
        <p className="text-xs font-medium mb-1" style={{ color: "rgba(255,255,255,0.85)" }}>
          {variant.name}
        </p>
        <p className="text-[10px] uppercase tracking-[0.12em]" style={{ color: "rgba(255,255,255,0.35)" }}>
          {variant.strap}
        </p>
      </div>

      {/* Add to Cart button */}
      <button
        onClick={(e) => { e.stopPropagation(); onAddToCart(); }}
        className="btn-pill"
        style={{
          fontSize: 9,
          padding: "6px 16px",
          borderColor: variant.accent,
          color: variant.accent,
          letterSpacing: "0.15em",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.backgroundColor = variant.accent;
          (e.currentTarget as HTMLElement).style.color = "#0D0D0D";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
          (e.currentTarget as HTMLElement).style.color = variant.accent;
        }}
      >
        Add to Cart
      </button>

      {isActive && (
        <motion.div
          layoutId="activeDot"
          style={{
            position: "absolute",
            bottom: 14,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: variant.accent,
          }}
        />
      )}
    </motion.div>
  );
}
