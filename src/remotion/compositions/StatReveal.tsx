import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

const words = [
  { text: "72", delay: 0, color: "white" },
  { text: "hours.", delay: 8, color: "white" },
  { text: "One", delay: 18, color: "white" },
  { text: "charge.", delay: 26, color: "#C9A84C" },
];

export function StatRevealComposition() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const captionOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#080808",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        overflow: "hidden",
      }}
    >
      {/* Headline words */}
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
        {words.map(({ text, delay, color }) => {
          const progress = spring({
            frame: frame - delay,
            fps,
            config: { damping: 14, stiffness: 80, mass: 1 },
          });

          const translateY = interpolate(progress, [0, 1], [40, 0]);
          const opacity = interpolate(progress, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          });
          const clipProgress = interpolate(progress, [0, 1], [100, 0]);

          return (
            <div
              key={text + delay}
              style={{
                opacity,
                transform: `translateY(${translateY}px)`,
                clipPath: `inset(0 ${clipProgress}% 0 0)`,
                color,
                fontSize: 96,
                fontWeight: 700,
                fontFamily: "Inter, sans-serif",
                lineHeight: 1,
              }}
            >
              {text}
            </div>
          );
        })}
      </div>

      {/* Caption */}
      <p
        style={{
          opacity: captionOpacity,
          color: "rgba(255,255,255,0.4)",
          fontSize: 14,
          fontFamily: "Inter, sans-serif",
          letterSpacing: "0.1em",
          marginTop: 16,
        }}
      >
        Our most advanced power cell to date.
      </p>
    </div>
  );
}
