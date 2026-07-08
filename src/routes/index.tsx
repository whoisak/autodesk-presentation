import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { slides, slideBg } from "@/lib/slides";
import { ScaledSlide } from "@/components/ScaledSlide";
import { SlideView } from "@/components/SlideView";
import { SlideTransition } from "@/components/SlideTransition";
import { useDeckSync } from "@/lib/useDeckSync";
import { usePointerSync } from "@/lib/usePointerSync";
import { PointerPings } from "@/components/PointerPings";

function isTextEntryTarget(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
}

function blurAfterClick(e: React.MouseEvent<HTMLButtonElement>) {
  e.currentTarget.blur();
}


export const Route = createFileRoute("/")({
  component: DeckPage,
});

function DeckPage() {
  const total = slides.length;
  const { index, setIndex, next, prev, sync } = useDeckSync(total);
  const [presenting, setPresenting] = useState(false);
  const [popout, setPopout] = useState<Window | null>(null);
  const [focusView, setFocusView] = useState(false);

  const current = slides[index];
  const upcoming = slides[index + 1];


  // Keyboard shortcuts (edit mode)
  useEffect(() => {
    if (presenting) return;
    const onKey = (e: KeyboardEvent) => {
      if (focusView) return; // overlay handles its own keys
      if (isTextEntryTarget(e.target)) return;
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      else if (e.key.toLowerCase() === "p") openPopout();
      else if (e.key === "F5" || (e.shiftKey && e.key.toLowerCase() === "f")) { e.preventDefault(); setPresenting(true); }
      else if (e.key.toLowerCase() === "v") { e.preventDefault(); setFocusView(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [presenting, focusView, next, prev]);

  function openPopout() {
    // Ensure the current slide index is persisted before the popout mounts,
    // and re-broadcast so an already-open window snaps to the current slide.
    sync();
    if (popout && !popout.closed) { popout.focus(); sync(); return; }
    const maxW = Math.min(window.screen.availWidth, 1920);
    const maxH = Math.min(window.screen.availHeight, 1080);
    // keep the window at a 16:9 ratio so the slide fills it without distortion
    const scale = Math.min(maxW / 1920, maxH / 1080);
    const width = Math.round(1920 * scale);
    const height = Math.round(1080 * scale);
    const left = Math.round((window.screen.availWidth - width) / 2);
    const top = Math.round((window.screen.availHeight - height) / 2);
    const w = window.open(
      "/present/audience",
      "akf-audience",
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=no,status=no,toolbar=no,menubar=no,location=no`
    );
    setPopout(w);
    // Re-broadcast after the popout has had a chance to mount its listener.
    window.setTimeout(sync, 400);
    window.setTimeout(sync, 1200);
  }

  if (presenting) {
    return <PresenterMode onExit={() => setPresenting(false)} openPopout={openPopout} popoutOpen={!!popout && !popout.closed} />;
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background: "var(--cream)" }}>
      <Header
        onPresent={() => setPresenting(true)}
        onOpenPopout={openPopout}
        onToggleFocus={() => setFocusView(v => !v)}
        focusView={focusView}
        popoutOpen={!!popout && !popout.closed}
        index={index}
        total={total}
        onPrev={prev}
        onNext={next}
      />
      <div
        className="flex-1 grid"
        style={{
          gridTemplateColumns: "260px 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          minHeight: 0,
        }}
      >
        <Thumbnails index={index} onSelect={setIndex} />
        <NotesPanel slide={current} nextSlide={upcoming} />
      </div>
      {focusView && (
        <FocusOverlay
          slide={current}
          index={index}
          total={total}
          onClose={() => setFocusView(false)}
          onNext={next}
          onPrev={prev}
        />
      )}
    </div>
  );
}

function Header({ onPresent, onOpenPopout, onToggleFocus, focusView, popoutOpen, index, total, onPrev, onNext }: {
  onPresent: () => void; onOpenPopout: () => void; onToggleFocus: () => void; focusView: boolean;
  popoutOpen: boolean; index: number; total: number; onPrev: () => void; onNext: () => void;
}) {
  return (
    <header
      className="flex items-center justify-between px-6 py-4 border-b"
      style={{ borderColor: "oklch(0.88 0.02 75)", background: "oklch(0.985 0.008 85)" }}
    >
      <div className="flex items-center gap-3">
        <div
          style={{
            fontFamily: "var(--font-serif)", fontSize: 22, fontWeight: 600,
            color: "var(--wine)", letterSpacing: "-0.02em",
          }}
        >
          akf<span style={{ color: "var(--ink)" }}>.deck</span>
        </div>
        <span className="font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
          ~/interview-panel.deck
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div
          className="flex items-center gap-2 mr-2 px-3 py-1.5 rounded-full font-mono text-sm"
          style={{ border: "1px solid var(--border)", background: "oklch(0.98 0.008 85)" }}
        >
          <button
            type="button"
            onClick={onPrev}
            disabled={index === 0}
            style={{ opacity: index === 0 ? 0.3 : 1 }}
            aria-label="previous slide"
          >←</button>
          <span style={{ color: "var(--muted-foreground)" }}>{index + 1} / {total}</span>
          <button
            type="button"
            onClick={onNext}
            disabled={index === total - 1}
            style={{ opacity: index === total - 1 ? 0.3 : 1 }}
            aria-label="next slide"
          >→</button>
        </div>

        <button
          type="button"
          onClick={(e) => { onOpenPopout(); blurAfterClick(e); }}
          className="font-mono text-sm px-3 py-2 rounded border transition"
          style={{
            borderColor: "var(--border)",
            color: popoutOpen ? "var(--wine)" : "var(--ink)",
            background: popoutOpen ? "oklch(0.94 0.02 75)" : "transparent",
          }}
        >
          {popoutOpen ? "● audience window open" : "open audience window"}
        </button>
        <button
          type="button"
          onClick={(e) => { onToggleFocus(); blurAfterClick(e); }}
          className="font-mono text-sm px-3 py-2 rounded border transition"
          style={{
            borderColor: "var(--border)",
            color: focusView ? "var(--wine)" : "var(--ink)",
            background: focusView ? "oklch(0.94 0.02 75)" : "transparent",
          }}
        >
          {focusView ? "● focus view" : "focus view"}
        </button>
        <button
          type="button"
          onClick={(e) => { onPresent(); blurAfterClick(e); }}
          className="font-mono text-sm px-4 py-2 rounded"
          style={{ background: "var(--wine)", color: "var(--cream)" }}
        >
          ▶ present
        </button>
      </div>
    </header>
  );
}

function FocusOverlay({ slide, index, total, onClose, onNext, onPrev }: {
  slide: (typeof slides)[number]; index: number; total: number;
  onClose: () => void; onNext: () => void; onPrev: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); onNext(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); onPrev(); }
      else if (e.key === "Escape") onClose();
      else if (e.key.toLowerCase() === "v") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNext, onPrev, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ background: "oklch(0.18 0.02 60)" }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-6 py-3">
        <span className="font-mono text-sm" style={{ color: "oklch(0.75 0.05 30)" }}>
          focus view · slide {index + 1} of {total}
        </span>
        <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onPrev(); blurAfterClick(e); }}
            disabled={index === 0}
            className="font-mono text-sm px-3 py-1.5 rounded"
            style={{ background: "oklch(0.28 0.02 60)", color: "var(--cream)", opacity: index === 0 ? 0.4 : 1 }}
          >← prev</button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onNext(); blurAfterClick(e); }}
            disabled={index === total - 1}
            className="font-mono text-sm px-3 py-1.5 rounded"
            style={{ background: "var(--wine)", color: "var(--cream)", opacity: index === total - 1 ? 0.4 : 1 }}
          >next →</button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onClose(); blurAfterClick(e); }}
            className="font-mono text-sm px-3 py-1.5 rounded"
            style={{ border: "1px solid oklch(0.4 0.03 60)", color: "var(--cream)" }}
          >close (esc)</button>
        </div>
      </div>
      <div className="flex-1 p-6 min-h-0">
        <div
          className="relative w-full h-full overflow-hidden rounded-lg"
          style={{ background: slideBg(slide) }}
          onClick={(e) => e.stopPropagation()}
        >
          <SlideTransition slide={slide} index={index} total={total} />
        </div>
      </div>
    </div>
  );
}

function Thumbnails({ index, onSelect }: { index: number; onSelect: (i: number) => void }) {
  return (
    <aside
      className="overflow-y-auto border-r py-4 px-3 space-y-2"
      style={{ borderColor: "oklch(0.88 0.02 75)" }}
    >
      {slides.map((s, i) => (
        <button
          key={s.id}
          onClick={() => onSelect(i)}
          className="w-full text-left transition"
          style={{
            display: "block",
            padding: 6,
            borderRadius: 8,
            background: i === index ? "oklch(0.94 0.03 20)" : "transparent",
            border: i === index ? "1px solid var(--wine)" : "1px solid transparent",
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-xs truncate" style={{ color: "var(--ink)" }}>
              {s.title.split("\n")[0]}
            </span>
          </div>
          <div
            className="relative overflow-hidden rounded"
            style={{
              aspectRatio: "16 / 9",
              background: slideBg(s),
              border: "1px solid oklch(0.88 0.02 75)",
            }}
          >
            <ScaledSlide>
              <SlideView slide={s} index={i} total={slides.length} />
            </ScaledSlide>
          </div>
        </button>
      ))}
    </aside>
  );
}



function NotesPanel({ slide, nextSlide }: { slide: (typeof slides)[number]; nextSlide?: (typeof slides)[number] }) {
  return (
    <aside
      className="overflow-y-auto border-l flex flex-col"
      style={{ borderColor: "oklch(0.88 0.02 75)", background: "oklch(0.985 0.008 85)" }}
    >
      <div className="p-5 border-b" style={{ borderColor: "oklch(0.88 0.02 75)" }}>
        <div className="font-mono text-xs mb-2" style={{ color: "var(--wine)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          $ cat script.md
        </div>
        <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 20, fontWeight: 500, letterSpacing: "-0.01em" }}>
          {slide.title.split("\n")[0]}
        </h3>
      </div>
      <div className="p-5 flex-1 overflow-y-auto">
        <div style={{ whiteSpace: "pre-wrap", fontSize: 15, lineHeight: 1.65, color: "var(--ink)" }}>
          {slide.notes}
        </div>
      </div>
      {nextSlide && (
        <div className="p-4 border-t" style={{ borderColor: "oklch(0.88 0.02 75)", background: "oklch(0.96 0.012 80)" }}>
          <div className="font-mono text-xs mb-1" style={{ color: "var(--muted-foreground)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            up next
          </div>
          <div style={{ fontFamily: "var(--font-serif)", fontSize: 16 }}>
            {nextSlide.title.split("\n")[0]}
          </div>
        </div>
      )}
    </aside>
  );
}

/* ─────────────────────────  PRESENTER MODE  ───────────────────────── */

function PresenterMode({ onExit, openPopout, popoutOpen }: {
  onExit: () => void; openPopout: () => void; popoutOpen: boolean;
}) {
  const total = slides.length;
  const { index, next, prev } = useDeckSync(total);
  const current = slides[index];
  const upcoming = slides[index + 1];
  const startRef = useRef<number>(Date.now());
  const [elapsed, setElapsed] = useState("0:00");
  const scriptRef = useRef<HTMLDivElement>(null);
  const { pings, sendPing } = usePointerSync();

  const handleSlideClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    sendPing(x, y);
  };

  useEffect(() => {
    if (scriptRef.current) scriptRef.current.scrollTop = 0;
  }, [index]);

  useEffect(() => {
    startRef.current = Date.now();
    const t = setInterval(() => {
      const s = Math.floor((Date.now() - startRef.current) / 1000);
      const mm = Math.floor(s / 60);
      const ss = String(s % 60).padStart(2, "0");
      setElapsed(`${mm}:${ss}`);
    }, 500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      else if (e.key === "Escape") onExit();
      else if (e.key.toLowerCase() === "p") openPopout();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, onExit, openPopout]);

  const timerColor = useMemo(() => {
    const s = (Date.now() - startRef.current) / 1000;
    if (s > 40 * 60) return "var(--destructive)";
    return "var(--wine)";
  }, [elapsed]);

  return (
    <div className="fixed inset-0 flex flex-col" style={{ background: "oklch(0.985 0.008 85)", color: "var(--ink)" }}>
      <div className="flex items-center justify-between px-6 py-3 border-b" style={{ borderColor: "oklch(0.88 0.02 75)" }}>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm" style={{ color: "var(--wine)" }}>presenter view</span>
          <span className="font-mono text-sm" style={{ opacity: 0.5 }}>·</span>
          <span className="font-mono text-sm" style={{ color: "var(--muted-foreground)" }}>slide {index + 1} of {total}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-lg" style={{ color: timerColor }}>⏱ {elapsed}</span>
          <button
            onClick={() => { startRef.current = Date.now(); setElapsed("0:00"); }}
            title="Reset timer"
            className="font-mono text-xs px-2 py-1 rounded"
            style={{ border: "1px solid var(--border)", color: "var(--muted-foreground)", background: "transparent" }}
          >
            ↺
          </button>
          <button
            onClick={openPopout}
            className="font-mono text-xs px-3 py-1.5 rounded"
            style={{
              background: popoutOpen ? "oklch(0.94 0.02 75)" : "transparent",
              border: "1px solid var(--border)",
              color: popoutOpen ? "var(--wine)" : "var(--ink)",
            }}
          >
            {popoutOpen ? "● audience live" : "open audience window"}
          </button>
          <button
            onClick={onExit}
            className="font-mono text-xs px-3 py-1.5 rounded"
            style={{ border: "1px solid var(--border)", color: "var(--ink)" }}
          >
            exit (esc)
          </button>
        </div>
      </div>

      <div className="flex-1 grid min-h-0" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
        {/* Left: current + next preview */}
        <div className="flex flex-col p-6 gap-4 min-h-0">
          <div className="font-mono text-xs" style={{ color: "var(--wine)", letterSpacing: "0.1em" }}>
            NOW SHOWING
          </div>
          <div
            onClick={handleSlideClick}
            className="relative overflow-hidden rounded-lg flex-1 cursor-crosshair"
            style={{ background: slideBg(current), border: "1px solid oklch(0.88 0.02 75)" }}
          >
            <ScaledSlide>
              <SlideView slide={current} index={index} total={total} />
            </ScaledSlide>
            <PointerPings pings={pings} />
          </div>
          <div className="grid grid-cols-[auto_1fr] gap-4 items-stretch" style={{ height: 180 }}>
            <div className="flex flex-col justify-between">
              <div className="font-mono text-xs" style={{ color: "var(--wine)", letterSpacing: "0.1em" }}>
                UP NEXT
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="font-mono px-4 py-2 rounded"
                  style={{ background: "oklch(0.94 0.02 75)", color: "var(--ink)", border: "1px solid var(--border)", opacity: index === 0 ? 0.4 : 1 }}
                  disabled={index === 0}
                >← prev</button>
                <button
                  onClick={next}
                  className="font-mono px-4 py-2 rounded"
                  style={{ background: "var(--wine)", color: "var(--cream)", opacity: index === total - 1 ? 0.4 : 1 }}
                  disabled={index === total - 1}
                >next →</button>
              </div>
            </div>
            <div className="relative overflow-hidden rounded" style={{ background: upcoming ? slideBg(upcoming) : "var(--cream)", border: "1px solid oklch(0.88 0.02 75)" }}>
              {upcoming ? (
                <ScaledSlide>
                  <SlideView slide={upcoming} index={index + 1} total={total} />
                </ScaledSlide>
              ) : (
                <div className="w-full h-full flex items-center justify-center font-mono text-sm" style={{ color: "var(--muted-foreground)" }}>
                  end of deck
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: script */}
        <div className="flex flex-col border-l min-h-0" style={{ borderColor: "oklch(0.88 0.02 75)" }}>
          <div className="px-6 pt-3 pb-2 border-b" style={{ borderColor: "oklch(0.88 0.02 75)" }}>
            <div className="font-mono text-xs mb-1" style={{ color: "var(--wine)", letterSpacing: "0.1em" }}>
              SCRIPT
            </div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 16, fontWeight: 500, letterSpacing: "-0.01em", color: "var(--ink)", margin: 0 }}>
              {current.title.split("\n")[0]}
            </h3>
          </div>
          <div ref={scriptRef} className="px-6 pb-6 overflow-y-auto flex-1">
            <div style={{ whiteSpace: "pre-wrap", fontSize: 18, lineHeight: 1.7, color: "var(--ink)" }}>
              {current.notes}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
