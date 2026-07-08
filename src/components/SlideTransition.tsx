import { useEffect, useRef, useState } from "react";
import { ScaledSlide } from "./ScaledSlide";
import { SlideView } from "./SlideView";
import { slideBg, type slides as SlidesArr } from "@/lib/slides";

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
export function SlideTransition({ slide, index, total, duration = 650 }: Props) {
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

  // Incoming slide sweeps in over the stationary outgoing slide.
  // Each layer carries its own background so the sweep visibly reveals the
  // new slide's color. The outgoing slide gets a soft blur that fades in
  // slowly as it is covered. The incoming slide starts slightly blurry
  // and sharpens as it settles into place.
  const sweepDistance = 100; // % of the layer width
  const exitBlur = 4;        // px — subtle blur on the outgoing slide
  const enterBlur = 6;       // px — incoming slide starts slightly blurry
  let translateX = 0;
  let blur = 0;

  if (phase === "enter" && !active) {
    translateX = direction * sweepDistance;
    blur = enterBlur;
  } else if (phase === "exit" && active) {
    blur = exitBlur;
  }

  // Outgoing blur fades in more slowly than the sweep so it feels gentle
  // without holding up the incoming slide's timing.
  const filterDuration = phase === "exit" ? Math.round(duration * 1.6) : duration;

  return (
    <div
      className="absolute inset-0"
      style={{
        background: slideBg(layer.slide),
        transform: `translate3d(${translateX}%, 0, 0)`,
        filter: blur ? `blur(${blur}px)` : undefined,
        transition: `transform ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94), filter ${filterDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        willChange: "transform, filter",
        zIndex: phase === "enter" ? 1 : 0,
        pointerEvents: phase === "enter" ? "auto" : "none",
      }}
    >
      <ScaledSlide>
        <SlideView slide={layer.slide} index={layer.index} total={total} />
      </ScaledSlide>
    </div>
  );
}

