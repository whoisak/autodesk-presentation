import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { slides, slideBg } from "@/lib/slides";
import { SlideTransition } from "@/components/SlideTransition";
import { useDeckSync } from "@/lib/useDeckSync";
import { usePointerSync } from "@/lib/usePointerSync";
import { PointerPings } from "@/components/PointerPings";

export const Route = createFileRoute("/present/audience")({
  component: AudienceView,
});

function AudienceView() {
  const total = slides.length;
  const { index } = useDeckSync(total);
  const current = slides[index];
  const { pings } = usePointerSync();

  useEffect(() => {
    document.title = `AKF Deck — ${index + 1}/${total}`;
  }, [index, total]);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ background: slideBg(current), overflow: "hidden" }}
    >
      <div className="w-full h-full relative overflow-hidden">
        <SlideTransition slide={current} index={index} total={total} />
        <PointerPings pings={pings} />
      </div>
    </div>
  );
}
