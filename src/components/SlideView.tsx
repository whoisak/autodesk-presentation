import type { Slide } from "@/lib/slides";

export function SlideView({ slide, index, total }: { slide: Slide; index: number; total: number }) {
  const isReversed = slide.variant === "wine" || slide.reversed;
  return (
    <div className={`slide-content${isReversed ? " slide-reversed" : ""}`}>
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
    case "threeCards":
      return <ThreeCardsLayout slide={slide} />;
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
    case "heroQuote":
      return <HeroQuoteLayout slide={slide} />;
    case "overview":
      return <OverviewLayout slide={slide} />;
    case "highlight":
      return <HighlightLayout slide={slide} />;
    case "workflow":
      return <WorkflowLayout slide={slide} />;
    case "metric":
      return <MetricLayout slide={slide} />;
    case "visual":
      return <VisualLayout slide={slide} />;
    case "wideImage":
      return <WideImageLayout slide={slide} />;
    case "beforeAfter":
      return <BeforeAfterLayout slide={slide} />;
    case "influence":
      return <InfluenceLayout slide={slide} />;
    case "scenarioHero":
      return <ScenarioHeroLayout slide={slide} />;
    case "screenshot":
      return <ScreenshotLayout slide={slide} />;
    case "titleImage":
      return <TitleImageLayout slide={slide} />;
    case "sideBySide":
      return <SideBySideLayout slide={slide} />;
    default:
      return null;
  }


}

function CaseStudyIntroLayout({ slide }: { slide: Slide }) {
  const roles: {
    role: string;
    tool: string;
    repo: "connected" | "blocked" | "gap";
    note: string;
  }[] = [
    { role: "Product", tool: "Lovable · Replit", repo: "blocked", note: "prototypes outside the design system" },
    { role: "Design",  tool: "Figma",           repo: "gap",     note: "static mocks, no code, losing leverage" },
    { role: "Engineering", tool: "Claude Code", repo: "connected", note: "the only tool cleared for the repo" },
  ];

  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 150, bottom: 140 }}>
      <Kicker text={slide.kicker} />

      <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 96, marginTop: 24, alignItems: "start" }}>
        {/* Left: thesis */}
        <div>
          <h2
            className="slide-title"
            style={{ fontSize: 76, lineHeight: 1.02, marginBottom: 36, maxWidth: 780 }}
          >
            {slide.title}
          </h2>
          <div
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: 30,
              lineHeight: 1.35,
              color: "var(--wine)",
              maxWidth: 720,
              borderLeft: "3px solid var(--wine)",
              paddingLeft: 28,
            }}
          >
            The double diamond compressed. The trio collapsed. AI prototyping got democratized —
            and design was the role most at risk of getting written out of its own delivery step.
          </div>
          <div
            className="font-mono"
            style={{
              marginTop: 40,
              fontSize: 20,
              letterSpacing: "0.14em",
              color: "var(--muted-foreground)",
              maxWidth: 680,
              lineHeight: 1.5,
            }}
          >
            OPTRO · ENTERPRISE RISK &amp; COMPLIANCE ·
            <br />6 DESIGNERS, 2 ADJACENT TEAMS, 1 SHRINKING WINDOW
          </div>
        </div>

        {/* Right: who ships prototypes landscape */}
        <div>
          <div
            className="font-mono"
            style={{
              fontSize: 20,
              letterSpacing: "0.18em",
              color: "var(--wine)",
              marginBottom: 22,
            }}
          >
            WHO SHIPS THE PROTOTYPE
          </div>

          <div
            style={{
              border: "1px solid color-mix(in oklch, var(--wine) 16%, transparent)",
              borderRadius: 22,
              padding: "10px 0",
              background: "color-mix(in oklch, var(--wine) 3%, var(--cream))",
            }}
          >
            {roles.map((r, i) => (
              <div
                key={r.role}
                style={{
                  display: "grid",
                  gridTemplateColumns: "170px 1fr 170px",
                  alignItems: "center",
                  gap: 24,
                  padding: "22px 32px",
                  borderTop: i === 0 ? "none" : "1px solid color-mix(in oklch, var(--wine) 12%, transparent)",
                  opacity: r.repo === "gap" ? 1 : 1,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 28,
                    fontWeight: 500,
                    color: "var(--wine)",
                  }}
                >
                  {r.role}
                </div>
                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: 20,
                      letterSpacing: "0.06em",
                      color: "var(--wine)",
                      textDecoration: r.repo === "gap" ? "line-through" : "none",
                      textDecorationColor: "color-mix(in oklch, var(--wine) 55%, transparent)",
                      textDecorationThickness: "2px",
                      marginBottom: 4,
                    }}
                  >
                    {r.tool}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontStyle: "italic",
                      fontSize: 18,
                      color: "var(--muted-foreground)",
                      lineHeight: 1.35,
                    }}
                  >
                    {r.note}
                  </div>
                </div>
                <RepoBadge state={r.repo} />
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 22,
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: 22,
              color: "var(--muted-foreground)",
              lineHeight: 1.4,
            }}
          >
            Only Claude was cleared to touch the repo — so every prototype worth shipping
            routed around design.
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroQuoteLayout({ slide }: { slide: Slide }) {
  const img = slide.images?.[0];
  const quote = slide.quotes?.[0];

  return (
    <div
      className="absolute flex flex-col items-center justify-center"
      style={{ left: 140, right: 140, top: 170, bottom: 140 }}
    >
      {img?.src && (
        <div
          style={{
            width: "100%",
            maxWidth: 1180,
            height: 520,
            marginBottom: 56,
          }}
        >
          <img
            src={img.src}
            alt={img.alt}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>
      )}

      {quote && (
        <div style={{ maxWidth: 1100, textAlign: "center" }}>
          <div
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: 36,
              lineHeight: 1.35,
              color: "var(--ink)",
              letterSpacing: "-0.01em",
            }}
          >
            &ldquo;{quote.text}&rdquo;
          </div>
          <div
            className="font-mono"
            style={{
              fontSize: 20,
              color: "var(--wine)",
              marginTop: 28,
              letterSpacing: "0.08em",
            }}
          >
            — {quote.attribution}
          </div>
        </div>
      )}
    </div>
  );
}

function RepoBadge({ state }: { state: "connected" | "blocked" | "gap" }) {


  const label =
    state === "connected" ? "REPO ACCESS" : state === "blocked" ? "NO REPO ACCESS" : "NO CODE PATH";
  const dot =
    state === "connected"
      ? "var(--wine)"
      : state === "blocked"
        ? "#e26d5c"
        : "color-mix(in oklch, var(--wine) 40%, transparent)";
  return (
    <div
      className="font-mono"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        justifySelf: "end",
        fontSize: 14,
        letterSpacing: "0.16em",
        color: "var(--wine)",
        border: "1px solid color-mix(in oklch, var(--wine) 22%, transparent)",
        borderRadius: 99,
        padding: "8px 14px",
        whiteSpace: "nowrap",
        background: "var(--cream)",
      }}
    >
      <span style={{ width: 9, height: 9, borderRadius: 99, background: dot }} />
      {label}
    </div>
  );
}


function Kicker({ text }: { text?: string }) {
  if (!text) return null;
  return <div className="slide-kicker">{text}</div>;
}

function OverviewLayout({ slide }: { slide: Slide }) {
  const items = slide.items ?? [];

  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 170, bottom: 140 }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: "100%",
          gap: 64,
        }}
      >
        {slide.logo && (
          <div style={{ height: 52 }}>
            <img
              src={slide.logo}
              alt="Optro logo"
              style={{
                height: "100%",
                width: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
        )}

        <div>
          {slide.subtitle && (
            <div
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: 40,
                lineHeight: 1.35,
                color: "var(--wine)",
                maxWidth: 850,
                marginBottom: 64,
                letterSpacing: "-0.02em",
              }}
            >
              {slide.subtitle}
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48 }}>
            {items.map((item, i) => (
              <div
                key={i}
                style={{
                  borderTop: "4px solid var(--wine)",
                  paddingTop: 36,
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    fontSize: 20,
                    letterSpacing: "0.12em",
                    color: "var(--muted-foreground)",
                    textTransform: "uppercase",
                    marginBottom: 20,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 54,
                    lineHeight: 1.05,
                    letterSpacing: "-0.03em",
                    fontWeight: 500,
                    color: "var(--ink)",
                    marginBottom: 16,
                  }}
                >
                  {item.title}
                </div>
                {item.body && (
                  <div className="slide-body" style={{ color: "var(--muted-foreground)" }}>
                    {item.body}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}



function HighlightLayout({ slide }: { slide: Slide }) {
  return (
    <div className="absolute flex items-center" style={{ left: 140, right: 140, top: 140, bottom: 140 }}>
      <div
        style={{
          width: 6,
          height: 220,
          background: "var(--terracotta)",
          marginRight: 64,
          borderRadius: 99,
          flexShrink: 0,
        }}
      />
      <div style={{ maxWidth: 1450 }}>
        <div
          className="slide-title"
          style={{
            fontSize: 66,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "var(--cream)",
          }}
        >
          {slide.body}
        </div>
      </div>
    </div>
  );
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

function ThreeCardsLayout({ slide }: { slide: Slide }) {
  const items = slide.items ?? [];
  return (
    <div
      className="absolute"
      style={{
        left: 140,
        right: 140,
        top: 180,
        bottom: 140,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Kicker text={slide.kicker} />
      {slide.subtitle && (
        <h2
          className="slide-title"
          style={{ marginTop: 20, maxWidth: 1500, fontSize: 72, lineHeight: 1.05 }}
        >
          {slide.subtitle}
        </h2>
      )}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          marginTop: 40,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 40,
            width: "100%",
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                background: "color-mix(in oklch, var(--cream) 70%, white)",
                border: "1px solid oklch(0.86 0.02 75)",
                borderRadius: 20,
                padding: 48,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div
                className="font-mono"
                style={{
                  fontSize: 20,
                  color: "var(--terracotta)",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 38,
                  lineHeight: 1.15,
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                  color: "var(--ink)",
                }}
              >
                {item.title}
              </div>
            </div>
          ))}
        </div>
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
      <h2 className="slide-title" style={{ marginTop: 24, marginBottom: 108, maxWidth: 1500 }}>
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
          <div
            key={i}
            style={{
              border: "1px solid color-mix(in oklch, var(--wine) 16%, transparent)",
              borderRadius: 24,
              padding: 48,
              background: "color-mix(in oklch, var(--wine) 3%, var(--cream))",
            }}
          >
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

function WorkflowLayout({ slide }: { slide: Slide }) {
  const img = slide.images?.[0];

  return (
    <div className="absolute" style={{ left: 0, right: 0, top: 0, bottom: 0 }}>
      <div className="absolute" style={{ left: 140, right: 140, top: 230, bottom: 140 }}>
        <Kicker text={slide.kicker} />
        <h2 className="slide-title" style={{ marginTop: 20, maxWidth: 1500, fontSize: 72, lineHeight: 1.05 }}>
          {slide.title}
        </h2>
        {slide.subtitle && (
          <div className="slide-subtitle" style={{ marginTop: 16, maxWidth: 1200 }}>
            {slide.subtitle}
          </div>
        )}
      </div>

      {img?.src && (
        <div
          className="absolute flex items-center justify-center"
          style={{ left: 80, right: 80, top: 560, bottom: 0 }}
        >
          <img
            src={img.src}
            alt={img.alt}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>
      )}
    </div>
  );
}

function MetricLayout({ slide }: { slide: Slide }) {
  const metric = slide.metric;
  if (!metric) return null;

  return (
    <div className="absolute" style={{ left: 0, right: 0, top: 0, bottom: 0 }}>
      <div
        className="absolute flex flex-col"
        style={{ left: 140, right: 140, top: 160, bottom: 120, justifyContent: "center", alignItems: "center" }}
      >
        <div
          className="flex flex-col"
          style={{
            width: 1200,
            background: "color-mix(in oklch, var(--wine) 4%, var(--cream))",
            border: "1px solid color-mix(in oklch, var(--wine) 10%, transparent)",
            borderRadius: 24,
            padding: "48px 64px",
          }}
        >
          <div className="font-mono" style={{ fontSize: 18, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--wine)" }}>
            {metric.eyebrow}
          </div>
          <div className="slide-title" style={{ fontSize: 56, lineHeight: 1.05, marginTop: 12 }}>
            {metric.title}
          </div>

          <div className="font-mono" style={{ fontSize: 18, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted-foreground)", marginTop: 44 }}>
            {metric.label}
          </div>
          <div className="font-serif" style={{ fontSize: 120, lineHeight: 1, letterSpacing: "-0.04em", color: "var(--wine)", marginTop: 10 }}>
            {metric.value}
          </div>

          {metric.attributes && metric.attributes.length > 0 && (
            <>
              <div style={{ height: 1, background: "color-mix(in oklch, var(--wine) 12%, transparent)", marginTop: 36, marginBottom: 28 }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
                {metric.attributes.map((attr, i) => (
                  <div key={i}>
                    <div className="font-mono" style={{ fontSize: 16, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted-foreground)", marginBottom: 10 }}>
                      {attr.label}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: "50%",
                          background: attr.tone === "bad" ? "var(--destructive)" : "var(--wine)",
                          flexShrink: 0,
                        }}
                      />
                      <div className="font-serif" style={{ fontSize: 36, lineHeight: 1.1, color: "var(--ink)" }}>
                        {attr.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {metric.footnote && (
          <div style={{ width: 1200, marginTop: 56 }}>
            <div className="font-serif" style={{ fontSize: 36, lineHeight: 1.4, color: "var(--wine)", fontStyle: "italic" }}>
              {metric.footnote}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function VisualLayout({ slide }: { slide: Slide }) {
  const img = slide.images?.[0];

  return (
    <div className="absolute flex flex-col" style={{ left: 0, right: 0, top: 0, bottom: 0, alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 1200, textAlign: "center" }}>
        <h2 className="slide-title" style={{ fontSize: 88, lineHeight: 1.05, marginBottom: 24 }}>
          {slide.title}
        </h2>
        {slide.subtitle && (
          <div className="slide-subtitle" style={{ fontSize: 40, lineHeight: 1.25, color: "var(--wine)", maxWidth: 900, margin: "0 auto" }}>
            {slide.subtitle}
          </div>
        )}
      </div>

      {img?.src && (
        <div style={{ marginTop: 64, width: 1100, maxHeight: 520 }}>
          <img
            src={img.src}
            alt={img.alt}
            style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
          />
        </div>
      )}
    </div>
  );
}

function WideImageLayout({ slide }: { slide: Slide }) {
  const img = slide.images?.[0];
  const hasTitle = !!slide.title;

  return (
    <div className="absolute flex flex-col" style={{ left: 0, right: 0, top: 0, bottom: 0, alignItems: "center" }}>
      {hasTitle && (
        <div style={{ width: "100%", padding: "140px 140px 0", textAlign: "center" }}>
          <h2 className="slide-title" style={{ fontSize: 76, lineHeight: 1.05 }}>
            {slide.title}
          </h2>
        </div>
      )}

      {img?.src && (
        <div style={{ flex: 1, width: "100%", padding: "170px 100px 60px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img
            src={img.src}
            alt={img.alt}
            style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
          />
        </div>
      )}
    </div>
  );
}


function BeforeAfterLayout({ slide }: { slide: Slide }) {
  const c = slide.comparison;
  if (!c) return null;

  const Side = ({
    side,
    tinted,
  }: {
    side: { label: string; title: string; metricLabel: string; value: string; attributes: { label: string; value: string; tone: "bad" | "good" }[] };
    tinted: boolean;
  }) => (
    <div
      style={{
        flex: 1,
        padding: "56px 72px",
        background: tinted ? "color-mix(in oklch, var(--wine) 8%, transparent)" : "transparent",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        className="font-mono"
        style={{ fontSize: 22, letterSpacing: "0.24em", textTransform: "uppercase", color: "var(--wine)" }}
      >
        {side.label}
      </div>
      <div
        className="font-serif"
        style={{ fontSize: 56, lineHeight: 1.05, letterSpacing: "-0.02em", color: "var(--ink)", marginTop: 8 }}
      >
        {side.title}
      </div>

      <div
        className="font-mono"
        style={{
          fontSize: 20,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--muted-foreground)",
          marginTop: 56,
        }}
      >
        {side.metricLabel}
      </div>
      <div
        className="font-serif"
        style={{ fontSize: 128, lineHeight: 1, letterSpacing: "-0.04em", color: "var(--wine)", marginTop: 8 }}
      >
        {side.value}
      </div>

      <div style={{ height: 1, background: "color-mix(in oklch, var(--wine) 15%, transparent)", marginTop: 56, marginBottom: 32 }} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
        {side.attributes.map((attr, i) => (
          <div key={i}>
            <div
              className="font-mono"
              style={{
                fontSize: 18,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--muted-foreground)",
                marginBottom: 12,
              }}
            >
              {attr.label}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: attr.tone === "bad" ? "var(--destructive)" : "var(--wine)",
                  flexShrink: 0,
                }}
              />
              <div className="font-serif" style={{ fontSize: 36, lineHeight: 1.1, color: "var(--ink)" }}>
                {attr.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="absolute" style={{ left: 0, right: 0, top: 0, bottom: 0 }}>
      <div
        className="absolute flex flex-col"
        style={{ left: 120, right: 120, top: 200, bottom: 100, alignItems: "center" }}
      >
        {c.eyebrow && (
          <div
            className="font-mono"
            style={{
              fontSize: 22,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--wine)",
              marginBottom: 32,
            }}
          >
            {c.eyebrow}
          </div>
        )}

        <div
          style={{
            position: "relative",
            width: "100%",
            border: "1px solid color-mix(in oklch, var(--wine) 14%, transparent)",
            borderRadius: 28,
            background: "color-mix(in oklch, var(--wine) 3%, var(--cream))",
            display: "flex",
            overflow: "hidden",
          }}
        >
          <Side side={c.before} tinted={false} />
          <Side side={c.after} tinted={true} />

          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: 88,
              height: 88,
              borderRadius: "50%",
              background: "var(--cream)",
              border: "1px solid color-mix(in oklch, var(--wine) 20%, transparent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--wine)",
              fontStyle: "italic",
              fontSize: 28,
            }}
            className="font-serif"
          >
            vs
          </div>
        </div>

        {c.footnote && (
          <div
            className="font-serif"
            style={{
              marginTop: 40,
              fontSize: 32,
              fontStyle: "italic",
              color: "var(--wine)",
              textAlign: "center",
            }}
          >
            {c.footnote}
          </div>
        )}
      </div>
    </div>
  );
}

function InfluenceLayout({ slide }: { slide: Slide }) {
  const constituents = slide.constituents ?? [];

  return (
    <div className="absolute" style={{ left: 0, right: 0, top: 0, bottom: 0 }}>
      <div
        className="absolute flex flex-col"
        style={{ left: 140, right: 140, top: 180, bottom: 140, justifyContent: "center" }}
      >
        <h2 className="slide-title" style={{ maxWidth: 1500, marginBottom: 96 }}>
          {slide.title}
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px 56px",
          }}
        >
          {constituents.map((name, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 32,
                padding: "40px 48px",
                background: "color-mix(in oklch, var(--wine) 4%, var(--cream))",
                border: "1px solid color-mix(in oklch, var(--wine) 12%, transparent)",
                borderRadius: 20,
              }}
            >
              <div
                className="font-mono"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--wine)",
                  color: "var(--cream)",
                  fontSize: 24,
                  letterSpacing: "0.04em",
                  flexShrink: 0,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 40,
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                  fontWeight: 500,
                  color: "var(--ink)",
                }}
              >
                {name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScenarioHeroLayout({ slide }: { slide: Slide }) {
  const img = slide.images?.[0];

  return (
    <div className="absolute" style={{ left: 0, right: 0, top: 0, bottom: 0 }}>
      <div
        className="absolute"
        style={{
          left: 140,
          right: 140,
          top: 160,
          bottom: 140,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
      >
        <div>
          <h2 className="slide-title" style={{ maxWidth: 750, lineHeight: 1.05 }}>
            {slide.title}
          </h2>
          {slide.subtitle && (
            <div
              className="slide-subtitle"
              style={{
                marginTop: 40,
                maxWidth: 700,
                color: "var(--wine)",
                fontStyle: "italic",
              }}
            >
              {slide.subtitle}
            </div>
          )}
        </div>

        {img?.src && (
          <div
            style={{
              height: "100%",
              maxHeight: 760,
              borderRadius: 28,
              background: "linear-gradient(145deg, color-mix(in oklch, var(--wine) 85%, black), var(--wine))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 48,
              overflow: "hidden",
            }}
          >
            <img
              src={img.src}
              alt={img.alt}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function ScreenshotLayout({ slide }: { slide: Slide }) {
  const img = slide.images?.[0];

  return (
    <div className="absolute" style={{ left: 0, right: 0, top: 0, bottom: 0 }}>
      <div
        className="absolute"
        style={{
          left: 100,
          right: 100,
          top: 150,
          bottom: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {img?.src && (
          <img
            src={img.src}
            alt={img.alt}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
            }}
          />
        )}
      </div>
    </div>
  );
}

function TitleImageLayout({ slide }: { slide: Slide }) {
  const img = slide.images?.[0];
  const hasTitle = slide.title && slide.title.trim().length > 0;

  if (!hasTitle) {
    return (
      <div
        className="absolute"
        style={{
          left: 140,
          right: 140,
          top: 196,
          bottom: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {img?.src && (
          <img
            src={img.src}
            alt={img.alt}
            style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
          />
        )}
      </div>
    );
  }

  if (slide.centered) {
    return (
      <div
        className="absolute"
        style={{
          left: 140,
          right: 140,
          top: 180,
          bottom: 140,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        {img?.src && (
          <img
            src={img.src}
            alt={img.alt}
            style={{
              width: "auto",
              height: "auto",
              maxWidth: 420,
              maxHeight: 320,
              objectFit: "contain",
              display: "block",
              marginBottom: 24,
            }}
          />
        )}
        <h2 className="slide-title" style={{ fontSize: 72, lineHeight: 1.05, maxWidth: 1200 }}>
          {slide.title}
        </h2>
        {slide.subtitle && (
          <p
            style={{
              marginTop: 24,
              fontSize: 32,
              lineHeight: 1.3,
              maxWidth: 900,
              color: "var(--wine)",
            }}
          >
            {slide.subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 180, bottom: 140 }}>
      <h2 className="slide-title" style={{ maxWidth: 1500, fontSize: 72, lineHeight: 1.05 }}>
        {slide.title}
      </h2>
      {img?.src && (
        <img
          src={img.src}
          alt={img.alt}
          style={{
            position: "absolute",
            top: 200,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            display: "block",
          }}
        />
      )}
    </div>
  );
}

function SideBySideLayout({ slide }: { slide: Slide }) {
  const img = slide.images?.[0];

  return (
    <div className="absolute" style={{ left: 140, right: 140, top: 180, bottom: 140 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          height: "100%",
          alignItems: "center",
        }}
      >
        <h2 className="slide-title" style={{ maxWidth: 700, fontSize: 72, lineHeight: 1.05 }}>
          {slide.title}
        </h2>
        {img?.src && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
            <img
              src={img.src}
              alt={img.alt}
              style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

