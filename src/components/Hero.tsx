"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Player, type PlayerRef } from "@remotion/player";
import { HeroWatchComposition } from "@/remotion/compositions/HeroWatch";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const, delay },
});

export default function Hero() {
  const playerRef = useRef<PlayerRef>(null);

  // GSAP scroll scrub: tie player seekTo scroll position
  useEffect(() => {
    let gsap: typeof import("gsap").gsap;
    let ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;

    (async () => {
      const gsapModule = await import("gsap");
      const stModule = await import("gsap/ScrollTrigger");
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const player = playerRef.current;
          if (!player) return;
          // Map scroll progress 0→1 to frames 0→180
          const frame = Math.floor(self.progress * 180);
          player.seekTo(frame);
        },
      });
    })();

    return () => {
      ScrollTrigger?.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", background: "#0D0D0D" }}
    >
      {/* Remotion Player — full bleed background */}
      <div className="absolute inset-0" style={{ pointerEvents: "none" }}>
        <Player
          ref={playerRef}
          component={HeroWatchComposition}
          durationInFrames={180}
          compositionWidth={1920}
          compositionHeight={1080}
          fps={30}
          loop
          autoPlay
          style={{ width: "100%", height: "100%" }}
          controls={false}
          showVolumeControls={false}
          clickToPlay={false}
          acknowledgeRemotionLicense
        />
      </div>

      {/* Dark vignette overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(13,13,13,0.2) 20%, rgba(13,13,13,0.7) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Text content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <motion.p
          {...fadeUp(0.4)}
          className="text-xs uppercase tracking-[0.25em] mb-6"
          style={{ color: "var(--muted)" }}
        >
          Precision Timepieces
        </motion.p>

        <motion.h1
          {...fadeUp(0.65)}
          className="font-bold text-white leading-none mb-8"
          style={{ fontSize: "clamp(56px, 8vw, 96px)" }}
        >
          Time, refined.
        </motion.h1>

        <motion.div {...fadeUp(0.95)}>
          <Link href="/product" className="btn-pill">
            Explore Collection
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div
          className="scroll-indicator-line"
          style={{
            width: 1,
            height: 40,
            background:
              "linear-gradient(to bottom, transparent, rgba(255,255,255,0.5))",
          }}
        />
        <span
          className="text-[9px] uppercase tracking-[0.2em]"
          style={{ color: "rgba(255,255,255,0.4)" }}
        >
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
