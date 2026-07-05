import type { Slide } from "@/lib/slides";

export function SlideView({ slide, index, total }: { slide: Slide; index: number; total: number }) {
  return (
    <div className={`slide-content${slide.reversed ? " slide-reversed" : ""}`}>
      <SlideChrome index={index} total={total} section={slide.section} />
      <SlideBody slide={slide} />
    </div>
  );
}

function SlideChrome({ index, total, section }: { index: number; total: number; section?: string }) {
  return (
    <>
      <div
        className="absolute font-mono"
        style={{
          top: 56,
          left: 96,
          fontSize: 22,
          color: "var(--wine)",
          letterSpacing: "0.06em",
        }}
      >
        {section ?? ""}
      </div>
      <div
        className="absolute font-mono"
        style={{
          top: 56,
          right: 96,
          fontSize: 22,
          color: "var(--muted-foreground)",
          letterSpacing: "0.08em",
        }}
      >
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
      <div
        className="absolute"
        style={{
          left: 96,
          right: 96,
          top: 96,
          borderTop: "1px solid oklch(0.85 0.02 75)",
        }}
      />
    </>
  );
}

function SlideBody({ slide }: { slide: Slide }) {
  switch (slide.layout) {
    case "title":
      return <TitleLayout slide={slide} />;
    case "thanks":
      return <ThanksLayout slide={slide} />;
    case "agenda":
      return <AgendaLayout slide={slide} />;
    case "prose":
      return <ProseLayout slide={slide} />;
    case "cards":
      return <CardsLayout slide={slide} />;
    case "quotes":
      return <QuotesLayout slide={slide} />;
    case "twoColumn":
      return <TwoColumnLayout slide={slide} />;
    case "stats":
      return <StatsLayout slide={slide} />;
    case "threePhotos":
      return <ThreePhotosLayout slide={slide} />;
    case "editorialPhoto":
      return <EditorialPhotoLayout slide={slide} />;
    case "summation":
      return <SummationLayout slide={slide} />;
    case "caseStudyIntro":
      return <CaseStudyIntroLayout slide={slide} />;
    default:
      return null;
  }
}

function CaseStudyIntroLayout({ slide }: { slide: Slide }) {
  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 150, bottom: 140 }}>
      <Kicker text={slide.kicker} />
      <h2
        className="slide-title"
        style={{ marginTop: 20, marginBottom: 44, maxWidth: 1500, fontSize: 68, lineHeight: 1.05 }}
      >
        {slide.title}
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
        {/* Left: Claude-style prompt card */}
        <div
          style={{
            borderRadius: 22,
            background: "color-mix(in oklch, var(--wine) 4%, var(--cream))",
            border: "1px solid color-mix(in oklch, var(--wine) 14%, transparent)",
            padding: 0,
            overflow: "hidden",
            boxShadow: "0 20px 60px -30px color-mix(in oklch, var(--wine) 40%, transparent)",
          }}
        >
          {/* window chrome */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "18px 26px",
              borderBottom: "1px solid color-mix(in oklch, var(--wine) 12%, transparent)",
            }}
          >
            <span style={{ width: 14, height: 14, borderRadius: 99, background: "#e26d5c" }} />
            <span style={{ width: 14, height: 14, borderRadius: 99, background: "#e8b96b" }} />
            <span style={{ width: 14, height: 14, borderRadius: 99, background: "#7fae6f" }} />
            <div
              className="font-mono"
              style={{
                marginLeft: 22,
                fontSize: 20,
                letterSpacing: "0.14em",
                color: "var(--wine)",
              }}
            >
              CLAUDE · NEW PROTOTYPE
            </div>
          </div>
          {/* prompt body */}
          <div style={{ padding: "36px 40px 44px", display: "flex", gap: 22 }}>
            <div
              style={{
                flex: "0 0 auto",
                width: 60,
                height: 60,
                borderRadius: 16,
                background: "color-mix(in oklch, var(--wine) 10%, var(--cream))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
                color: "var(--wine)",
              }}
            >
              ✦
            </div>
            <div style={{ flex: 1 }}>
              <div
                className="font-mono"
                style={{
                  fontSize: 18,
                  letterSpacing: "0.14em",
                  color: "var(--muted-foreground)",
                  marginBottom: 14,
                }}
              >
                DESCRIBE YOUR GOAL
              </div>
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  fontSize: 34,
                  lineHeight: 1.25,
                  color: "var(--wine)",
                }}
              >
                “I want to see the relationship between strategic objectives and their associated risks.”
              </div>
            </div>
          </div>
        </div>

        {/* Right: By the Numbers */}
        <div>
          <div
            className="font-mono"
            style={{
              fontSize: 20,
              letterSpacing: "0.18em",
              color: "var(--wine)",
              textAlign: "center",
              marginBottom: 22,
            }}
          >
            BY THE NUMBERS
          </div>
          <div
            style={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              borderRadius: 22,
              overflow: "hidden",
              border: "1px solid color-mix(in oklch, var(--wine) 14%, transparent)",
            }}
          >
            {/* Before */}
            <MetricCell
              label="BEFORE"
              title="Engineering Environment"
              value="40+ hrs"
              friction="High"
              curve="Extreme"
              danger
              background="color-mix(in oklch, var(--wine) 3%, var(--cream))"
            />
            {/* After */}
            <MetricCell
              label="AFTER"
              title="Claude Design Tool"
              value="~1 hr"
              friction="Low"
              curve="Low"
              background="color-mix(in oklch, var(--wine) 10%, var(--cream))"
            />

            {/* vs badge */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: 62,
                height: 62,
                borderRadius: 99,
                background: "var(--cream)",
                border: "1px solid color-mix(in oklch, var(--wine) 30%, transparent)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: 22,
                color: "var(--wine)",
              }}
            >
              vs
            </div>
          </div>
          <div
            style={{
              marginTop: 20,
              textAlign: "center",
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: 24,
              color: "var(--muted-foreground)",
            }}
          >
            ~40× faster from idea to working prototype
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCell({
  label,
  title,
  value,
  friction,
  curve,
  danger,
  background,
}: {
  label: string;
  title: string;
  value: string;
  friction: string;
  curve: string;
  danger?: boolean;
  background: string;
}) {
  const dot = danger ? "#e26d5c" : "var(--wine)";
  return (
    <div style={{ padding: "28px 32px 32px", background }}>
      <div
        className="font-mono"
        style={{
          fontSize: 16,
          letterSpacing: "0.18em",
          color: "var(--wine)",
          marginBottom: 10,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: 30,
          lineHeight: 1.1,
          color: "var(--wine)",
          marginBottom: 22,
          fontWeight: 500,
        }}
      >
        {title}
      </div>
      <div
        className="font-mono"
        style={{
          fontSize: 14,
          letterSpacing: "0.18em",
          color: "var(--muted-foreground)",
          marginBottom: 6,
        }}
      >
        TIME TO FIRST PROTOTYPE
      </div>
      <div
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: 60,
          lineHeight: 1,
          color: "var(--wine)",
          marginBottom: 22,
          fontWeight: 500,
        }}
      >
        {value}
      </div>
      <div
        style={{
          borderTop: "1px solid color-mix(in oklch, var(--wine) 14%, transparent)",
          paddingTop: 16,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
        }}
      >
        <MetricStat label="FRICTION" value={friction} dot={dot} />
        <MetricStat label="LEARNING CURVE" value={curve} dot={dot} />
      </div>
    </div>
  );
}

function MetricStat({ label, value, dot }: { label: string; value: string; dot: string }) {
  return (
    <div>
      <div
        className="font-mono"
        style={{
          fontSize: 13,
          letterSpacing: "0.18em",
          color: "var(--muted-foreground)",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 22,
          color: "var(--wine)",
          fontWeight: 500,
        }}
      >
        <span style={{ width: 10, height: 10, borderRadius: 99, background: dot }} />
        {value}
      </div>
    </div>
  );
}

function Kicker({ text }: { text?: string }) {
  if (!text) return null;
  return <div className="slide-kicker">{text}</div>;
}

function TitleLayout({ slide }: { slide: Slide }) {
  return (
    <div
      className="absolute flex flex-col justify-center"
      style={{ left: 140, right: 140, top: 200, bottom: 180, gap: 48 }}
    >
      <Kicker text={slide.kicker} />
      <h1 className="slide-title-lg whitespace-pre-line" style={{ maxWidth: 1500 }}>
        {slide.title}
      </h1>
      {slide.subtitle && <div className="slide-subtitle">{slide.subtitle}</div>}
      {slide.footer && (
        <div
          className="font-mono"
          style={{
            fontSize: 22,
            color: "var(--muted-foreground)",
            marginTop: 24,
            letterSpacing: "0.05em",
          }}
        >
          {slide.footer}
        </div>
      )}
      <div
        className="absolute"
        style={{
          left: 0,
          bottom: 0,
          width: 320,
          height: 8,
          background: "var(--wine)",
        }}
      />
    </div>
  );
}

function ThanksLayout({ slide }: { slide: Slide }) {
  return (
    <div
      className="absolute flex flex-col items-center justify-center text-center"
      style={{ left: 140, right: 140, top: 140, bottom: 140, gap: 48 }}
    >
      <Kicker text={slide.kicker} />
      <h1 className="slide-title-lg">{slide.title}</h1>
      {slide.subtitle && <div className="slide-subtitle">{slide.subtitle}</div>}
      {slide.footer && (
        <div
          className="font-mono"
          style={{ fontSize: 24, color: "var(--wine)", marginTop: 40 }}
        >
          {slide.footer}
        </div>
      )}
    </div>
  );
}

function AgendaLayout({ slide }: { slide: Slide }) {
  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 180, bottom: 140 }}>
      <Kicker text={slide.kicker} />
      <h2 className="slide-title" style={{ marginTop: 24, marginBottom: 72, maxWidth: 1400 }}>
        {slide.title}
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        {slide.items?.map((item, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "180px 1fr",
              alignItems: "baseline",
              gap: 48,
              paddingBottom: 32,
              borderBottom:
                i === (slide.items?.length ?? 0) - 1
                  ? "none"
                  : "1px solid oklch(0.85 0.02 75)",
            }}
          >
            <div
              className="font-mono"
              style={{ fontSize: 32, color: "var(--wine)", letterSpacing: "0.02em" }}
            >
              {item.label}
            </div>
            <div>
              <div
                className="slide-body-lg"
                style={{ fontFamily: "var(--font-serif)", marginBottom: 8, fontWeight: 500 }}
              >
                {item.title}
              </div>
              <div className="slide-body" style={{ color: "var(--muted-foreground)" }}>
                {item.body}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProseLayout({ slide }: { slide: Slide }) {
  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 180, bottom: 140 }}>
      <Kicker text={slide.kicker} />
      <h2 className="slide-title" style={{ marginTop: 24, marginBottom: 56, maxWidth: 1500 }}>
        {slide.title}
      </h2>
      {slide.body && (
        <div
          className="slide-body-lg whitespace-pre-line"
          style={{ maxWidth: 1500, color: "var(--ink)" }}
        >
          {slide.body}
        </div>
      )}
    </div>
  );
}

function SummationLayout({ slide }: { slide: Slide }) {
  const lines = slide.lines ?? [];
  const lastIndex = lines.length - 1;
  const segment = slide.segment;

  return (
    <div className="absolute" style={{ left: 0, right: 0, top: 140, bottom: 80 }}>
      <div
        className="absolute flex flex-col justify-center"
        style={{ left: 140, right: 140, top: 80, bottom: 80 }}
      >
        <div
          className="photo-reveal-1"
          style={{
            maxWidth: 1400,
            opacity: 0,
          }}
        >
          <div
            className="font-mono uppercase"
            style={{
              fontSize: 18,
              letterSpacing: "0.18em",
              color: "var(--wine-soft)",
              marginBottom: 64,
            }}
          >
            {slide.kicker}
          </div>
          {lines.map((line, i) => (
            <div
              key={i}
              className={`photo-reveal-${Math.min(i + 1, 3)}`}
              style={{
                background: "var(--cream-deep)",
                borderLeft: "6px solid var(--wine)",
                padding: "28px 40px",
                marginBottom: i === lastIndex ? 0 : 20,
                fontFamily: "var(--font-serif)",
                fontSize: 56,
                lineHeight: 1.15,
                letterSpacing: "-0.03em",
                fontWeight: 500,
                color: "var(--ink)",
                opacity: 0,
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom accent line / section progress */}
      {segment ? (
        <SectionProgress segment={segment} />
      ) : (
        <div
          className="absolute"
          style={{
            left: 140,
            right: 140,
            bottom: 0,
            height: 4,
            background: "var(--wine)",
          }}
        />
      )}
    </div>
  );
}

function CardsLayout({ slide }: { slide: Slide }) {
  const items = slide.items ?? [];
  const cols = items.length >= 4 ? 4 : 3;
  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 180, bottom: 140 }}>
      <Kicker text={slide.kicker} />
      <h2 className="slide-title" style={{ marginTop: 24, marginBottom: 72, maxWidth: 1500 }}>
        {slide.title}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 40,
        }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              background: "oklch(0.99 0.008 85)",
              border: "1px solid oklch(0.86 0.02 75)",
              borderRadius: 12,
              padding: cols === 4 ? 36 : 44,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: 20,
                color: "var(--wine)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {item.label}
            </div>
            <div
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: cols === 4 ? 30 : 34,
                lineHeight: 1.15,
                fontWeight: 500,
                letterSpacing: "-0.01em",
              }}
            >
              {item.title}
            </div>
            <div
              style={{
                fontSize: cols === 4 ? 22 : 24,
                lineHeight: 1.4,
                color: "var(--muted-foreground)",
              }}
            >
              {item.body}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuotesLayout({ slide }: { slide: Slide }) {
  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 180, bottom: 140 }}>
      <Kicker text={slide.kicker} />
      <h2 className="slide-title" style={{ marginTop: 24, marginBottom: 64, maxWidth: 1500 }}>
        {slide.title}
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        {slide.quotes?.map((q, i) => (
          <div
            key={i}
            style={{
              borderLeft: "4px solid var(--wine)",
              paddingLeft: 40,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: 34,
                lineHeight: 1.3,
                color: "var(--ink)",
                marginBottom: 16,
              }}
            >
              &ldquo;{q.text}&rdquo;
            </div>
            <div
              className="font-mono"
              style={{
                fontSize: 20,
                color: "var(--wine)",
                letterSpacing: "0.05em",
              }}
            >
              — {q.attribution}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TwoColumnLayout({ slide }: { slide: Slide }) {
  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 180, bottom: 140 }}>
      <Kicker text={slide.kicker} />
      <h2 className="slide-title" style={{ marginTop: 24, marginBottom: 72, maxWidth: 1500 }}>
        {slide.title}
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
        {[slide.left, slide.right].map((col, i) =>
          col ? (
            <div key={i}>
              <div
                className="font-mono"
                style={{
                  fontSize: 22,
                  color: "var(--wine)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 20,
                }}
              >
                {col.title}
              </div>
              <div className="slide-body" style={{ color: "var(--ink)" }}>
                {col.body}
              </div>
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
}

function StatsLayout({ slide }: { slide: Slide }) {
  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 180, bottom: 140 }}>
      <Kicker text={slide.kicker} />
      <h2 className="slide-title" style={{ marginTop: 24, marginBottom: 72, maxWidth: 1500 }}>
        {slide.title}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${slide.stats?.length ?? 3}, 1fr)`,
          gap: 48,
          marginBottom: 60,
        }}
      >
        {slide.stats?.map((s, i) => (
          <div key={i}>
            <div
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: 128,
                lineHeight: 1,
                color: "var(--wine)",
                fontWeight: 500,
                letterSpacing: "-0.04em",
                marginBottom: 16,
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontSize: 22,
                lineHeight: 1.3,
                color: "var(--muted-foreground)",
                maxWidth: 380,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
      {slide.body && (
        <div
          className="slide-body whitespace-pre-line"
          style={{
            maxWidth: 1500,
            paddingTop: 32,
            borderTop: "1px solid oklch(0.85 0.02 75)",
            color: "var(--ink)",
          }}
        >
          <span
            className="font-mono"
            style={{ color: "var(--wine)", marginRight: 12, letterSpacing: "0.05em" }}
          >
            what i'd do differently →
          </span>
          {slide.body}
        </div>
      )}
    </div>
  );
}

function SectionProgress({ segment }: { segment: number }) {
  return (
    <div
      className="absolute"
      style={{
        left: 140,
        right: 140,
        bottom: 0,
        height: 4,
        display: "flex",
        gap: 3,
      }}
    >
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: "100%",
            background: "var(--wine)",
            opacity: i === segment ? 1 : i < segment ? 0.4 : 0.15,
          }}
        />
      ))}
    </div>
  );
}

function EditorialPhotoLayout({ slide }: { slide: Slide }) {
  const img = slide.images?.[0];
  const titleParts = slide.title.split("make things");
  const isAboutMeSection = slide.section === "What Draws Me to Design";
  const segment = slide.segment;

  const typographyColumn = (
    <div className="flex flex-col justify-between w-5/12 py-8">
      <div>
        <div
          className="font-mono uppercase"
          style={{
            fontSize: 20,
            letterSpacing: "0.18em",
            color: "var(--wine-soft)",
            marginBottom: 40,
          }}
        >
          {slide.kicker ?? slide.section}
        </div>
        <h1
          className="photo-reveal-1"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 96,
            lineHeight: 0.95,
            letterSpacing: "-0.035em",
            fontWeight: 500,
            color: "var(--ink)",
            opacity: 0,
          }}
        >
          {titleParts.length === 2 ? (
            <>
              {titleParts[0]}
              <span style={{ fontStyle: "italic", color: "var(--wine)" }}>make things</span>
              {titleParts[1]}
            </>
          ) : (
            slide.title
          )}
        </h1>
      </div>
      <div className="photo-reveal-2" style={{ opacity: 0 }}>
        <div
          style={{
            width: 64,
            height: 3,
            background: "var(--wine)",
            marginBottom: 32,
          }}
        />
        <div
          className="font-mono uppercase"
          style={{
            fontSize: 18,
            letterSpacing: "0.12em",
            lineHeight: 1.5,
            color: "var(--muted-foreground)",
          }}
        >
          {img?.caption ?? img?.alt ?? "Photo"}
        </div>
      </div>
    </div>
  );

  const imageColumn = (
    <div className="w-7/12 relative flex items-center justify-center">
      <div
        className="photo-frame photo-reveal-3"
        style={{
          position: "relative",
          width: "85%",
          height: "85%",
          opacity: 0,
        }}
      >
        {img?.src ? (
          <img
            src={img.src}
            alt={img.alt}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", borderRadius: 4 }}
          />
        ) : (
          <div
            className="font-mono"
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              color: "var(--wine-soft)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              background: "var(--cream-deep)",
              borderRadius: 4,
            }}
          >
            {img?.alt ?? "Image"} — placeholder
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="absolute" style={{ left: 0, right: 0, top: 140, bottom: 80 }}>
      <div
        className="w-full h-full flex items-stretch gap-16 px-16"
        style={{ padding: "60px 140px" }}
      >
        {slide.mirrored ? (
          <>
            {imageColumn}
            {typographyColumn}
          </>
        ) : (
          <>
            {typographyColumn}
            {imageColumn}
          </>
        )}
      </div>


      {/* Bottom accent line / section progress */}
      {isAboutMeSection && segment ? (
        <SectionProgress segment={segment} />
      ) : (
        <div
          className="absolute"
          style={{
            left: 140,
            right: 140,
            bottom: 0,
            height: 4,
            background: "var(--wine)",
          }}
        />
      )}
    </div>
  );
}


function ThreePhotosLayout({ slide }: { slide: Slide }) {
  const images = slide.images ?? [];
  const gap = 40;
  const marginX = 140;
  const marginTop = 200;
  const marginBottom = 120;
  const titleHeight = 120;
  const availableW = 1920 - marginX * 2;
  const availableH = 1080 - marginTop - marginBottom - titleHeight;
  const size = Math.min((availableW - gap * 2) / 3, availableH);
  const revealClass = ["photo-reveal-1", "photo-reveal-2", "photo-reveal-3"];
  const titleParts = slide.title.split("make things");
  return (
    <div className="absolute" style={{ left: 0, right: 0, top: 0, bottom: 0 }}>
      <div
        className="absolute flex items-center justify-center"
        style={{ left: 0, right: 0, top: marginTop, bottom: marginBottom + titleHeight }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap,
            height: size,
          }}
        >
          {images.map((img, i) => (
            <div
              key={i}
              className={`photo-frame ${revealClass[i] ?? ""}`}
              style={{
                width: size,
                height: size,
                flexShrink: 0,
                overflow: "hidden",
                opacity: 0,
              }}
            >
              {img.src ? (
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", borderRadius: 4 }}
                />
              ) : (
                <div
                  className="font-mono"
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    color: "var(--wine-soft)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    background: "var(--cream-deep)",
                    borderRadius: 4,
                  }}
                >
                  {img.alt} — placeholder
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div
        className="absolute flex items-end"
        style={{
          left: marginX,
          right: marginX,
          bottom: marginBottom,
          height: titleHeight,
        }}
      >
        <h1
          className="photo-reveal-3"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 72,
            lineHeight: 1,
            letterSpacing: "-0.03em",
            fontWeight: 500,
            color: "var(--wine)",
            opacity: 0,
          }}
        >
          {titleParts.length === 2 ? (
            <>
              {titleParts[0]}
              <span style={{ fontStyle: "italic", fontWeight: 400 }}>make things</span>
              {titleParts[1]}
            </>
          ) : (
            slide.title
          )}
        </h1>
      </div>
    </div>
  );
}

