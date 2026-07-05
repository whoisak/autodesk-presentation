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

  // Sharp geometric sweep with incoming blur.
  // The incoming slide sweeps in from the direction of travel while the
  // outgoing slide is pushed out in the same direction, creating a confident,
  // editorial "scene change" rather than a soft dissolve.
  const sweepDistance = 100; // % of the layer width
  let translateX = 0;
  let blur = 0;
  let opacity = 1;
  let scale = 1;

  if (phase === "enter") {
    if (!active) {
      translateX = direction * sweepDistance;
      blur = 22;
      opacity = 0;
      scale = 1;
    }
  } else {
    if (active) {
      translateX = direction * -sweepDistance;
      opacity = 0;
      scale = 1.02;
    }
  }

  return (
    <div
      className="absolute inset-0"
      style={{
        background: slideBg(layer.slide),
        transform: `translate3d(${translateX}%, 0, 0) scale(${scale})`,
        filter: `blur(${blur}px)`,
        opacity,
        transition: `transform ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94), filter ${duration}ms cubic-bezier(0.4, 0, 0.2, 1), opacity ${duration}ms ease`,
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

