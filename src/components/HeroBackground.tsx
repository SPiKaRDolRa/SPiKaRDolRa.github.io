"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { useIsDark } from "./useIsDark";

// The shader is its own chunk, loaded once the page is up, so it never delays the first paint.
// Until it arrives (or when WebGL2 is missing) the static `.hero-glow` gradient underneath shows the same colours.
const Grainient = dynamic(() => import("./backgrounds/Grainient"), { ssr: false });

// The colours live in globals.css (`--hero-ramp`, one list per theme) next to the rest of the palette,
// so switching the theme only has to re-read them.
function readRamp() {
  return getComputedStyle(document.documentElement)
    .getPropertyValue("--hero-ramp")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
}

/** Slow, grainy gradient behind the hero. The cursor stirs it; reduced motion gets a still frame. */
export function HeroBackground() {
  const dark = useIsDark();
  const ramp = useMemo(() => (dark === null ? null : readRamp()), [dark]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {ramp && ramp.length > 1 && (
        <Grainient
          colors={ramp}
          angle={55}
          flow={0.9}
          softness={1}
          silk={0.3}
          grainAmount={0.08}
          grainSize={0.5}
          // Extra contrast deepens the dark theme; on the light theme it would push the pale tints to white.
          contrast={dark ? 1.6 : 1}
          stir={0.8}
          intro={false}
          dpr={1.25}
          className="hero-bg-in"
        />
      )}
      {/* Melt into the page colour so the hero has no hard bottom edge. */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-bg sm:h-48" />
    </div>
  );
}
