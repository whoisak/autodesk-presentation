import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { slides } from "@/lib/slides";
import { SlideStage } from "@/components/SlideStage";
import { useDeckSync } from "@/lib/useDeckSync";

export const Route = createFileRoute("/present/audience")({
  component: AudienceView,
});

function AudienceView() {
  const total = slides.length;
  const { index } = useDeckSync(total);

  useEffect(() => {
    document.title = `AKF Deck — ${index + 1}/${total}`;
  }, [index, total]);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ background: "var(--cream)", overflow: "hidden" }}
    >
      <SlideStage index={index} parallax={false} />
    </div>
  );
}

