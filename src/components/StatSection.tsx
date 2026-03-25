"use client";

import { useRef, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { Player, type PlayerRef } from "@remotion/player";
import { StatRevealComposition } from "@/remotion/compositions/StatReveal";

// Ambient particles
function Particle({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: 1,
        height: 1,
        borderRadius: "50%",
        background: "white",
        opacity: 0,
        animation: `drift ${6 + delay}s ${delay}s ease-in-out infinite`,
      }}
    />
  );
}

export default function StatSection() {
  const playerRef = useRef<PlayerRef>(null);
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (inView && playerRef.current) {
      playerRef.current.seekTo(0);
      playerRef.current.play();
    }
  }, [inView]);

  // Seed particles deterministically
  const particles = Array.from({ length: 24 }, (_, i) => ({
    x: (i * 37 + 13) % 100,
    y: (i * 53 + 7) % 100,
    delay: (i * 0.4) % 4,
  }));

  return (
    <section
      ref={ref}
      className="relative w-full flex items-center justify-center overflow-hidden"
      style={{ minHeight: "80vh", background: "#080808" }}
    >
      {/* Particles */}
      {particles.map((p, i) => (
        <Particle key={i} {...p} />
      ))}

      {/* Remotion Player — stat reveal */}
      <div style={{ width: "100%", maxWidth: 900, padding: "0 24px" }}>
        <Player
          ref={playerRef}
          component={StatRevealComposition}
          durationInFrames={60}
          compositionWidth={1280}
          compositionHeight={400}
          fps={30}
          style={{ width: "100%", aspectRatio: "1280/400" }}
          controls={false}
          showVolumeControls={false}
          clickToPlay={false}
          acknowledgeRemotionLicense
        />
      </div>
    </section>
  );
}
