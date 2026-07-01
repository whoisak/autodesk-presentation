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
      const sx = rect.width / 1920;
      const sy = rect.height / 1080;
      setScale(Math.min(sx, sy));
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(parent);
    return () => ro.disconnect();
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
