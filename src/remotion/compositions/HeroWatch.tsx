import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface HeroWatchProps {
  hourDeg?: number;
  minuteDeg?: number;
  secondDeg?: number;
}

export function HeroWatchComposition({ hourDeg = 0, minuteDeg = 0, secondDeg = 0 }: HeroWatchProps) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Pendulum: 0→180 is full cycle, loop via ping-pong
  const halfCycle = durationInFrames / 2;
  const t = frame % durationInFrames;
  const phase = t < halfCycle ? t / halfCycle : (durationInFrames - t) / halfCycle;

  // Rotation: -12deg to +12deg
  const rotation = interpolate(phase, [0, 1], [-12, 12]);

  // Specular highlight X position (moves with rotation)
  const highlightX = interpolate(rotation, [-12, 12], [30, 70]);
  const highlightOpacity = interpolate(Math.abs(rotation), [0, 12], [0.08, 0.22]);

  // Shadow scale (grows when watch tilts)
  const shadowOpacity = interpolate(Math.abs(rotation), [0, 12], [0.3, 0.5]);
  const shadowBlur = interpolate(Math.abs(rotation), [0, 12], [20, 40]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#0D0D0D",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Watch container */}
      <div
        style={{
          position: "relative",
          width: 320,
          height: 400,
          transform: `rotate(${rotation}deg)`,
          filter: `drop-shadow(0 ${shadowBlur}px ${shadowBlur * 1.5}px rgba(0,0,0,${shadowOpacity}))`,
        }}
      >
        {/* Watch body */}
        <WatchBody hourDeg={hourDeg} minuteDeg={minuteDeg} secondDeg={secondDeg} />

        {/* Specular highlight overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 32,
            background: `radial-gradient(ellipse at ${highlightX}% 30%, rgba(255,255,255,${highlightOpacity}) 0%, transparent 60%)`,
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Ambient vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

function WatchBody({
  hourDeg,
  minuteDeg,
  secondDeg,
}: {
  hourDeg: number;
  minuteDeg: number;
  secondDeg: number;
}) {
  return (
    <svg
      width="320"
      height="400"
      viewBox="0 0 320 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Strap top */}
      <rect x="120" y="0" width="80" height="90" rx="8" fill="#1a1a1a" />
      <rect x="128" y="4" width="64" height="82" rx="6" fill="#111" />

      {/* Case */}
      <rect x="60" y="80" width="200" height="240" rx="32" fill="#222" />
      {/* Case edge highlight */}
      <rect
        x="61"
        y="81"
        width="198"
        height="238"
        rx="31"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
        fill="none"
      />

      {/* Crystal face */}
      <rect x="76" y="96" width="168" height="208" rx="24" fill="#0a0a0a" />
      {/* Crystal inner */}
      <rect x="80" y="100" width="160" height="200" rx="22" fill="#080808" />

      {/* Dial ring */}
      <circle cx="160" cy="200" r="72" fill="none" stroke="#2a2a2a" strokeWidth="2" />

      {/* Hour markers */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const r = 64;
        const x1 = 160 + Math.sin(angle) * r;
        const y1 = 200 - Math.cos(angle) * r;
        const x2 = 160 + Math.sin(angle) * (r - (i % 3 === 0 ? 10 : 6));
        const y2 = 200 - Math.cos(angle) * (r - (i % 3 === 0 ? 10 : 6));
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={i % 3 === 0 ? "#C9A84C" : "rgba(255,255,255,0.3)"}
            strokeWidth={i % 3 === 0 ? 2 : 1}
          />
        );
      })}

      {/* Hour hand — rotated around dial center (160, 200) */}
      <g transform={`rotate(${hourDeg}, 160, 200)`}>
        <line
          x1="160"
          y1="200"
          x2="160"
          y2="148"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      {/* Minute hand */}
      <g transform={`rotate(${minuteDeg}, 160, 200)`}>
        <line
          x1="160"
          y1="200"
          x2="160"
          y2="136"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* Second hand (blade + counterbalance) */}
      <g transform={`rotate(${secondDeg}, 160, 200)`}>
        <line
          x1="160"
          y1="200"
          x2="160"
          y2="148"
          stroke="#C9A84C"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <line
          x1="160"
          y1="200"
          x2="160"
          y2="228"
          stroke="#C9A84C"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>

      {/* Center dot */}
      <circle cx="160" cy="200" r="3" fill="#C9A84C" />

      {/* Crown */}
      <rect x="258" y="188" width="14" height="24" rx="4" fill="#1e1e1e" />
      <rect
        x="259"
        y="189"
        width="12"
        height="22"
        rx="3"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="0.5"
        fill="none"
      />

      {/* Strap bottom */}
      <rect x="120" y="310" width="80" height="90" rx="8" fill="#1a1a1a" />
      <rect x="128" y="314" width="64" height="82" rx="6" fill="#111" />

      {/* Strap buckle */}
      <rect x="144" y="360" width="32" height="18" rx="4" fill="#222" />
      <rect
        x="145"
        y="361"
        width="30"
        height="16"
        rx="3"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}
