import { useEffect, useRef, useState } from "react";
import { ScaledSlide } from "./ScaledSlide";
import { SlideView } from "./SlideView";
import type { slides as SlidesArr } from "@/lib/slides";

type Slide = (typeof SlidesArr)[number];

type Props = {
  slide: Slide;
  index: number;
  total: number;
  /** Transition duration in ms */
  duration?: number;
};

type Layer = {
  key: number;
  slide: Slide;
  index: number;
  phase: "enter" | "exit";
  direction: 1 | -1;
};

/**
 * Direction-aware slide transitions with blur + parallax.
 * Renders the outgoing slide on top of the incoming one for the transition window.
 */
export function SlideTransition({ slide, index, total, duration = 550 }: Props) {
  const [layers, setLayers] = useState<Layer[]>(() => [
    { key: 0, slide, index, phase: "enter", direction: 1 },
  ]);
  const prevIndexRef = useRef(index);
  const keyRef = useRef(1);

  useEffect(() => {
    if (index === prevIndexRef.current) return;
    const direction: 1 | -1 = index > prevIndexRef.current ? 1 : -1;
    prevIndexRef.current = index;

    const enteringKey = keyRef.current++;
    setLayers((prev) => {
      // Mark all current layers as exiting with this direction
      const exiting = prev.map<Layer>((l) => ({ ...l, phase: "exit", direction }));
      const entering: Layer = { key: enteringKey, slide, index, phase: "enter", direction };
      return [...exiting, entering];
    });

    const t = window.setTimeout(() => {
      setLayers((prev) => prev.filter((l) => l.key === enteringKey));
    }, duration);
    return () => clearTimeout(t);
  }, [index, slide, duration]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {layers.map((l) => (
        <TransitionLayer key={l.key} layer={l} total={total} duration={duration} />
      ))}
    </div>
  );
}

function TransitionLayer({
  layer,
  total,
  duration,
}: {
  layer: Layer;
  total: number;
  duration: number;
}) {
  // Start state (before RAF flip)
  const [active, setActive] = useState(false);

  useEffect(() => {
    const r = requestAnimationFrame(() =>
      requestAnimationFrame(() => setActive(true)),
    );
    return () => cancelAnimationFrame(r);
  }, []);

  const { phase, direction } = layer;

  // Parallax offset in px (applied to a wrapper around the scaled slide)
  const OFFSET = 160;

  let translateX = 0;
  let translateY = 0;
  let blur = 0;
  let opacity = 1;
  let scale = 1;

  if (phase === "enter") {
    // start off-screen in the direction of travel with a slight downward drift; end at 0
    if (!active) {
      translateX = direction === 1 ? OFFSET : -OFFSET;
      translateY = 20;
      scale = 0.96;
      blur = 14;
      opacity = 0;
    }
  } else {
    // exit: start at 0, move opposite to travel direction with a slight lift
    if (active) {
      translateX = direction === 1 ? -OFFSET : OFFSET;
      translateY = -16;
      scale = 1.03;
      blur = 14;
      opacity = 0;
    }
  }

  return (
    <div
      className="absolute inset-0"
      style={{
        transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
        filter: `blur(${blur}px)`,
        opacity,
        transition: `transform ${duration}ms cubic-bezier(0.2, 0.8, 0.2, 1), filter ${duration}ms ease, opacity ${duration}ms ease`,
        willChange: "transform, filter, opacity",
        pointerEvents: phase === "enter" ? "auto" : "none",
      }}
    >
      <ScaledSlide>
        <SlideView slide={layer.slide} index={layer.index} total={total} />
      </ScaledSlide>
    </div>
  );
}
