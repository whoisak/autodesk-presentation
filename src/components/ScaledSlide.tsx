import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Renders content at a fixed 1920x1080 canvas and scales it to fit its parent.
 * Parent must have position: relative and overflow: hidden.
 */
export function ScaledSlide({ children, className }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const parent = el.parentElement;
    if (!parent) return;

    const compute = () => {
      const rect = parent.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const sx = rect.width / 1920;
      const sy = rect.height / 1080;
      setScale(Math.min(sx, sy));
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(parent);
    window.addEventListener("resize", compute);
    window.addEventListener("load", compute);
    // Popout windows often report stale dimensions on first paint;
    // recompute a few times as the window settles.
    const timers = [50, 150, 400, 1000].map((ms) => window.setTimeout(compute, ms));
    const raf = requestAnimationFrame(compute);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", compute);
      window.removeEventListener("load", compute);
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
    };
  }, []);


  return (
    <div
      ref={containerRef}
      className={`slide-scale-wrapper ${className ?? ""}`}
      style={{ transform: `scale(${scale})` }}
    >
      {children}
    </div>
  );
}
