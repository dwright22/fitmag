import { useCurrentFrame, interpolate } from "remotion";

interface DialTransitionProps {
  fromColor: string;
  toColor: string;
  fromAccent: string;
  toAccent: string;
}

export function WatchDialTransitionComposition({
  fromColor = "#1a1a1a",
  toColor = "#0d1a2e",
  fromAccent = "#C9A84C",
  toAccent = "#A8B2BD",
}: DialTransitionProps) {
  const frame = useCurrentFrame();

  // Outgoing: frames 0–15
  const outgoingOpacity = interpolate(frame, [0, 15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outgoingRotateY = interpolate(frame, [0, 15], [0, 8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Incoming: frames 15–30
  const incomingOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const incomingRotateY = interpolate(frame, [15, 30], [-8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gold glow on incoming
  const glowOpacity = interpolate(frame, [15, 30], [0, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#0D0D0D",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: 800,
      }}
    >
      {/* Glow layer */}
      <div
        style={{
          position: "absolute",
          width: 280,
          height: 340,
          borderRadius: 32,
          background: `radial-gradient(ellipse at center, rgba(201,168,76,${glowOpacity}) 0%, transparent 70%)`,
          filter: "blur(30px)",
        }}
      />

      {/* Outgoing dial */}
      <div
        style={{
          position: "absolute",
          opacity: outgoingOpacity,
          transform: `rotateY(${outgoingRotateY}deg)`,
        }}
      >
        <DialFace bg={fromColor} accent={fromAccent} label="OBSIDIAN NIGHT" />
      </div>

      {/* Incoming dial */}
      <div
        style={{
          position: "absolute",
          opacity: incomingOpacity,
          transform: `rotateY(${incomingRotateY}deg)`,
        }}
      >
        <DialFace bg={toColor} accent={toAccent} label="ARCTIC BLUE" />
      </div>
    </div>
  );
}

function DialFace({
  bg,
  accent,
  label,
}: {
  bg: string;
  accent: string;
  label: string;
}) {
  return (
    <div
      style={{
        width: 240,
        height: 300,
        borderRadius: 28,
        background: bg,
        border: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 8,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dial face ring */}
      <div
        style={{
          width: 160,
          height: 160,
          borderRadius: "50%",
          border: `1px solid ${accent}40`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Hour markers */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const r = 68;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                width: i % 3 === 0 ? 2 : 1,
                height: i % 3 === 0 ? 10 : 6,
                background: i % 3 === 0 ? accent : "rgba(255,255,255,0.3)",
                transformOrigin: "bottom center",
                left: "50%",
                bottom: "50%",
                transform: `translateX(-50%) translateY(-${r}px) rotate(${i * 30}deg)`,
              }}
            />
          );
        })}
        {/* Hands */}
        <div
          style={{
            position: "absolute",
            width: 2,
            height: 44,
            background: "white",
            borderRadius: 2,
            transformOrigin: "bottom center",
            bottom: "50%",
            left: "50%",
            transform: "translateX(-50%) rotate(-30deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 1.5,
            height: 56,
            background: "white",
            borderRadius: 2,
            transformOrigin: "bottom center",
            bottom: "50%",
            left: "50%",
            transform: "translateX(-50%) rotate(60deg)",
          }}
        />
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: accent,
            position: "absolute",
          }}
        />
      </div>

      {/* Label */}
      <p
        style={{
          color: "rgba(255,255,255,0.4)",
          fontSize: 9,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          marginTop: 8,
        }}
      >
        {label}
      </p>
    </div>
  );
}
