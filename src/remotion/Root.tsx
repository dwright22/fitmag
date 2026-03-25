import { Composition } from "remotion";
import { HeroWatchComposition } from "./compositions/HeroWatch";
import { WatchDialTransitionComposition } from "./compositions/DialTransition";
import { StatRevealComposition } from "./compositions/StatReveal";

export function RemotionRoot() {
  return (
    <>
      <Composition
        id="HeroWatch"
        component={HeroWatchComposition}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WatchDialTransition"
        component={WatchDialTransitionComposition}
        durationInFrames={30}
        fps={30}
        width={480}
        height={600}
        defaultProps={{
          fromColor: "#1a1a1a" as string,
          toColor: "#0d1a2e" as string,
          fromAccent: "#C9A84C" as string,
          toAccent: "#A8B2BD" as string,
        }}
      />
      <Composition
        id="StatReveal"
        component={StatRevealComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={400}
      />
    </>
  );
}
