import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ScaledSlide } from "@/components/ScaledSlide";
import { SlideView } from "@/components/SlideView";
import { slides } from "@/lib/slides";

type Props = {
  index: number;
  /** enable subtle mouse-follow parallax on the current slide */
  parallax?: boolean;
  className?: string;
  background?: string;
};

/**
 * Cinematic transition wrapper around a ScaledSlide.
 * - Directional slide + blur + scale on change
 * - Optional pointer-based parallax on the active slide
 */
export function SlideStage({ index, parallax = true, className, background }: Props) {
  const total = slides.length;
  const current = slides[index];

  // track direction (forward = 1, back = -1)
  const prevIndexRef = useRef(index);
  const [direction, setDirection] = useState(1);
  useEffect(() => {
    setDirection(index >= prevIndexRef.current ? 1 : -1);
    prevIndexRef.current = index;
  }, [index]);

  // parallax
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (!parallax) return;
    const el = wrapRef.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setTilt({ x: nx, y: ny }));
    };
    const onLeave = () => setTilt({ x: 0, y: 0 });
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [parallax]);

  return (
    <div
      ref={wrapRef}
      className={`relative w-full h-full overflow-hidden ${className ?? ""}`}
      style={{ background: background ?? "var(--cream)", perspective: 1600 }}
    >
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={{
            enter: (d: number) => ({
              opacity: 0,
              x: d * 80,
              scale: 0.94,
              filter: "blur(24px)",
            }),
            center: {
              opacity: 1,
              x: 0,
              scale: 1,
              filter: "blur(0px)",
              transition: {
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
                opacity: { duration: 0.5 },
                filter: { duration: 0.6 },
              },
            },
            exit: (d: number) => ({
              opacity: 0,
              x: -d * 60,
              scale: 1.04,
              filter: "blur(20px)",
              transition: { duration: 0.55, ease: [0.7, 0, 0.84, 0] },
            }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
          style={{
            transformStyle: "preserve-3d",
            transform: parallax
              ? `rotateX(${(-tilt.y * 2).toFixed(3)}deg) rotateY(${(tilt.x * 2).toFixed(3)}deg) translate3d(${(tilt.x * -14).toFixed(2)}px, ${(tilt.y * -14).toFixed(2)}px, 0)`
              : undefined,
            transition: "transform 400ms cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform, filter, opacity",
          }}
        >
          <ScaledSlide>
            <SlideView slide={current} index={index} total={total} />
          </ScaledSlide>
        </motion.div>
      </AnimatePresence>

      {/* subtle vignette / light-wash layer for depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 30%, transparent 55%, oklch(0.2 0.02 60 / 0.10) 100%)",
          mixBlendMode: "multiply",
        }}
      />
    </div>
  );
}
