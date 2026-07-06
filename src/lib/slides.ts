import workflowAsset from "@/assets/expected_workflow.png.asset.json";
import workflowComparisonAsset from "@/assets/workflow_comparison.png.asset.json";
import workflowCompare2Asset from "@/assets/workflow-compare-2.png.asset.json";
import aiProcessSolutionAsset from "@/assets/ai-process-solution.png.asset.json";
import scenarioPlanningHeroAsset from "@/assets/scenario-planning-hero.png.asset.json";
import screenshotPlaceholderAsset from "@/assets/screenshot-placeholder.png.asset.json";
import bowtieWireframeAsset from "@/assets/bow-tie-wireframe.png.asset.json";
import bowtieCanvasAsset from "@/assets/bowtie-canvas.png.asset.json";
import dataArcAsset from "@/assets/data-arc.png.asset.json";
import monteCarloAnalysisAsset from "@/assets/monte-carlo-analysis.png.asset.json";
import monteCarloAnalysis33Asset from "@/assets/monte-carlo-analysis-33.png.asset.json";
import scenarioResponsePlan34Asset from "@/assets/scenario-response-plan-34.png.asset.json";
import lessonsLearnedFoundationAsset from "@/assets/lessons-learned-foundation.png.asset.json";
import girlThinkingAsset from "@/assets/girl-thinking.png.asset.json";
import leatherworkAsset from "@/assets/leatherwork.jpg.asset.json";
import pivotImageAsset from "@/assets/pivot_image.png.asset.json";
import croissantsAsset from "@/assets/croissants.jpg.asset.json";
import gardenAsset from "@/assets/garden.jpg.asset.json";
import ramekinsAsset from "@/assets/ramekins.jpg.asset.json";
import faucetAsset from "@/assets/faucet.jpg.asset.json";
import waterfilterAsset from "@/assets/waterfilter.jpg.asset.json";
import mountainAsset from "@/assets/mountain.jpg.asset.json";
import kitchenAsset from "@/assets/kitchen.jpg.asset.json";
import raceAsset from "@/assets/race.jpg.asset.json";
import wingedVictoryAsset from "@/assets/winged-victory.jpg.asset.json";
import sunriseRoadAsset from "@/assets/sunrise-road.jpg.asset.json";
import intermissionAsset from "@/assets/intermission.png.asset.json";
import charcuterieAsset from "@/assets/charcuterie.jpg.asset.json";


export type SlideLayout =
  | "title"
  | "agenda"
  | "prose"
  | "cards"
  | "threeCards"
  | "quotes"
  | "twoColumn"
  | "stats"
  | "thanks"
  | "threePhotos"
  | "editorialPhoto"
  | "summation"
  | "caseStudyIntro"
  | "heroQuote"
  | "overview"
  | "highlight"
  | "workflow"
  | "metric"
  | "visual"
  | "wideImage"
  | "beforeAfter"
  | "influence"
  | "scenarioHero"
  | "screenshot"
  | "titleImage"
  | "sideBySide";



export type Slide = {
  id: string;
  layout: SlideLayout;
  section?: string;
  kicker?: string;
  title: string;
  subtitle?: string;
  body?: string;
  logo?: string;
  variant?: "cream" | "wine" | "light";
  items?: { label?: string; title: string; body: string }[];
  quotes?: { text: string; attribution: string }[];
  left?: { title: string; body: string };
  right?: { title: string; body: string };
  stats?: { value: string; label: string }[];
  metric?: {
    eyebrow: string;
    title: string;
    label: string;
    value: string;
    attributes?: { label: string; value: string; tone: "bad" | "good" }[];
    footnote?: string;
  };
  comparison?: {
    eyebrow?: string;
    before: { label: string; title: string; metricLabel: string; value: string; attributes: { label: string; value: string; tone: "bad" | "good" }[] };
    after: { label: string; title: string; metricLabel: string; value: string; attributes: { label: string; value: string; tone: "bad" | "good" }[] };
    footnote?: string;
  };
  constituents?: string[];
  images?: { src?: string; alt: string; caption?: string; tag?: string }[];
  footer?: string;
  reversed?: boolean;
  mirrored?: boolean;
  lines?: string[];
  notes: string;
  anchor?: number;
  segment?: number;
  centered?: boolean;
};

export function slideBg(slide?: { reversed?: boolean; variant?: "cream" | "wine" | "light" } | null) {
  if (!slide) return "var(--slide-bg-cream)";
  if (slide.variant === "light") return "var(--slide-bg-light)";
  if (slide.variant === "wine" || slide.reversed) return "var(--slide-bg-wine)";
  return "var(--slide-bg-cream)";
}

export const slides: Slide[] = [
  {
    id: "title",
    section: "Introduction",
    layout: "title",
    kicker: "$ for autodesk",
    title: "Design leadership\n",
    variant: "wine",
    subtitle: "Building and mentoring high-performing design teams with servant leadership, autonomy, and accountability.",
    footer: "Ashley Kennedy-Foster  ·  July 2026",
    notes: "Thanks for having me today, my name is Ashley Kennedy-Foster, and I'm excited to talk to you all about my experience and what I could contribute to AutoDesk.",
  },
  {
    id: "agenda",
    section: "Agenda",
    layout: "agenda",
    title: "How I'll use the hour",
    items: [
      { label: "01", title: "What Draws Me to Design", body: "The intersection of how I think, what I value, and what I love to do." },
      { label: "02", title: "Reframing the design process for AI", body: "A UX-owned AI prototyping tool brought designers closer to code." },
      { label: "03", title: "Scenario Planning for Enterprise Risk", body: "How design management makes or breaks a new product launch." },
      { label: "04", title: "Q&A", body: "I'm an open book, ask away!" },
    ],
    notes:
      "I start the hour with a bit about me, followed by two recent cases that demosntrate how I lead. How would we like to handle questions? Would you like to ask along the way, or do we want to hold them until the end?\n",
  },
  {
    id: "draws-title",
    section: "What Draws Me to Design",
    layout: "title",
    title: "What Draws Me to Design",
    variant: "light",
    segment: 1,
    notes: "Let's start with a bit of a deep dive into who I am, and what drives me, and led me to design.",
  },
  {
    id: "make-things",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    kicker: "Leatherwork",
    title: "I like to make things",
    anchor: 1,
    segment: 1,
    images: [
      { src: leatherworkAsset.url, alt: "Leatherwork knife sheath with red stitching", caption: "ONE OF THE MOST COMPLEX PIECES I'VE BUILT" },
    ],
    notes:
      "I've always liked making things. Not just having ideas, but doing the work until there's something real in front of me. Leatherwork is one of my newer hobbies. This is one of the first items I sold, and when I was commissioned, I didn't know how I was going to make it, and that was what was so satisfying - the 10 or 15 iterations that continually improved to get to something I am incredibly proud of. ",
  },
  {
    id: "bake-things",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    mirrored: true,
    kicker: "The art of bread",
    title: "I like to make things",
    segment: 1,
    images: [
      { src: croissantsAsset.url, alt: "Golden croissants on a cooling rack", caption: "A BATCH THAT TOOK THREE DAYS TO LAMINATE" },
    ],
    notes:
      "I am very into breadmaking, and baking croissants is just as much an art as it is a science. The ingredients alone don't make good croissants; the process and the nuances of temperature, humidity, and timing will dictate the quality of the final product.",
  },

  {
    id: "grow-things",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    kicker: "HORTICULTURE",
    title: "I like to make things",
    segment: 1,
    images: [
      { src: gardenAsset.url, alt: "Vegetables growing in raised garden beds", caption: "SUMMER HARVEST FROM THE RAISED BEDS" },
    ],
    notes:
      "I've always had something growing, whether a single tomato plant on the patio or raised beds I now maintain. Growing vegetables takes a frustrating amount of patience, but if you're consistent, the payoff is an amazing bounty. I only eat summer tomatoes, and Tennessee can grow ridiculously hot peppers. \n\nI have an ever-expanding list of hobbies, but they all have something in common: something didn't exist, and now it does because I cared enough to learn, practice, and follow through.",
  },

  {
    id: "no-problems-ramekins",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    kicker: "3D PRINTING",
    title: "I don't like living with problems",
    anchor: 2,
    segment: 2,
    images: [
      { src: ramekinsAsset.url, alt: "Two ramekins with a red 3D-printed stacking ring", caption: "RAMEKINS THAT NO LONGER WOBBLE" },
    ],
    notes:
      "I'm also wired to solve problems. And Fusion360 and my 3d printer are my tools of choice. I had these ramekins that stacked poorly and wobbled. \n\nThere are probably millions of wobbly ramekins in the world, but mine don't wobble anymore.",
  },
  {
    id: "no-problems-faucet",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    mirrored: true,
    kicker: "3D PRINTING",
    title: "I don't like living with problems",
    segment: 2,
    images: [
      { src: faucetAsset.url, alt: "Bathroom faucet with a black 3D-printed spout extension redirecting water to the center of the sink", caption: "WATER WHERE YOUR HANDS ACTUALLY ARE" },
    ],
    notes:
      "Why do all bathroom faucets cram your hands to the back of the sink? I simply can not live that way. This printout sends water to the center; problem solved. ",
  },
  {
    id: "no-problems-waterfilter",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    kicker: "3D PRINTING",
    title: "I don't like living with problems",
    segment: 2,
    images: [
      { src: waterfilterAsset.url, alt: "3D-printed clip holding a faucet sprayer to fill a standing water filter hands-free", caption: "A TWO-MINUTE FILL, WITHOUT STANDING THERE" },
    ],
    notes:
      "And finally, we have a standing water filter that takes about 2 minutes to fill. Now I can do it hands-free. I love capturing measurements and thinking through the best way to build out a model, and then peeling off a tangible solution from the printer bed. It's addictive enough that I sometimes go looking for problems to solve around the house.\n\nI've been a UX manager for quite some time, and I'm still surprised by the friction our customers live with. I think even small problems are worth solving. I love recognizing a problem, working through a solution, and then living in a world where the problem is gone.",
  },

  {
    id: "hard-things-mountain",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    kicker: "HIKING",
    title: "I'm drawn to difficult things",
    anchor: 3,
    segment: 3,
    images: [
      { src: mountainAsset.url, alt: "Standing on a rocky mountain summit with the Adirondack High Peaks in the background", caption: "ONE OF THE 46 HIGH PEAKS IN NEW YORK" },
    ],
    notes:
      "I'm also drawn to difficult things. When I was still in NY, I was working toward climbing the 46 tallest peaks; this was one of them. I was tired at the end of the day.",
  },
  {
    id: "hard-things-kitchen",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    mirrored: true,
    kicker: "CONSTRUCTION",
    title: "I'm drawn to difficult things",
    segment: 3,
    images: [
      { src: kitchenAsset.url, alt: "Kitchen mid-remodel with freshly painted navy cabinets and papered-off countertops", caption: "EVERY DETAIL DONE BY MY HANDS" },
    ],
    notes:
      "I bit off more than I could chew with a full remodel of our kitchen, but I loved it even more because I placed every backsplash tile and finished the butcher block countertops myself.",
  },
  {
    id: "hard-things-race",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    kicker: "RUNNING",
    title: "I'm drawn to difficult things",
    segment: 3,
    images: [
      { src: raceAsset.url, alt: "At the finish area of a road race wearing a bib numbered 816", caption: "PROGRESS EARNED IN MILES" },
    ],
    notes:
      "This is a picture from a 5 or 10k I ran. I like pushing myself to the edge of what I know I can do. I legitimately love these activities because they are hard, and not everyone bothers to do them. I like the kind of work where progress is earned slowly, where you have to keep going after it stops being easy.\n\nTenacity is a core element of design leadership because most meaningful product work is like that. The problems are messy, the constraints seem limiting, and success is incremental. I have found that if there is no satisfaction in the hard work itself, there's no reason to make it to the end.",
  },
  {
    id: "meaning-sculpture",
    section: "What Draws Me to Design",
    kicker: "ART",
    layout: "editorialPhoto",
    title: "It's all experience",
    segment: 4,
    images: [
      { src: wingedVictoryAsset.url, alt: "The Winged Victory of Samothrace sculpture at the Louvre, viewed from below", caption: "TWENTY MINUTES IN FRONT OF STONE" },
    ],
    notes:
      "It's all experience. Designers think about sequence, proportion, contrast, flow, and hierarchy. I notice those things constantly in my own life.\n\nThis is the Winged Victory of Samothrace at the Louvre. It is by far my absolute favorite sculpture I have ever experienced. I walked past many sculptures that day, but this one held me for twenty minutes. I could not fully explain why, but I could feel the wind that swept the fabric, and I could see the body taking the next step. It's amazing that an artist created this experience out of stone.",
  },
  {
    id: "meaning-sunrise",
    section: "What Draws Me to Design",
    kicker: "THE GREAT WIDE OPEN",
    layout: "editorialPhoto",
    mirrored: true,
    title: "It's all experience",
    segment: 4,
    images: [
      { src: sunriseRoadAsset.url, alt: "Sunrise over a misty valley with a lone tree, seen from a quiet farm road", caption: "A QUIET ROAD IN PITTSFORD, NY" },
    ],
    notes:
      "This sunrise stopped me on a quiet farm road in Pittsford, NY. I paused my ride just to take it in. The light peaking through the hills, the mist collecting in the valleys, a singular tree breaking into the sky. The world can feel beautifully architected when you are paying attention.",
  },
  {
    id: "meaning-charcuterie",
    section: "What Draws Me to Design",
    kicker: "HUMAN CONNECTION",
    layout: "editorialPhoto",
    title: "It's all experience",
    segment: 4,
    images: [
      { src: charcuterieAsset.url, alt: "Charcuterie board with champagne in front of a fireplace on Christmas Eve", caption: "A CHRISTMAS EVE, CRAFTED WITH CARE" },
    ],
    notes:
      "Here is a wonderful experience crafted by my husband. A charcuterie board, with some champagne on a cold Christmas Eve, with a makeshift TV fire in the background. Every detail was intentionally placed to create something I will always remember.\n\nMeaningful experiences are everywhere. I find it deeply satisfying to notice why some moments feel more consequential than others. That awareness is a big part of how I think about design.",
  },
  {
    id: "summation",
    section: "What Draws Me to Design",
    layout: "summation",
    kicker: "THE THROUGH LINE",
    title: "This is where it all comes together",
    segment: 4,
    lines: [
      "I like making things.",
      "I like solving problems.",
      "I like hard work.",
      "And I think experience is important.",
    ],
    notes:
      "So when I think about why I chose design, it feels less like a career I selected and more like the place where these parts of me naturally came together.\n\nI like making things.\nI like solving problems.\nI like hard work.\nAnd I think experience is important.\n\nUX gives me a way to bring all of that into my work. As a manager, I get even more satisfaction from helping designers apply those same principles in their careers: Using curiosity to understand customers more deeply, shaping rough ideas into product decisions, negotiating business tradeoffs, and communicating the work clearly enough that teams can move forward together.\n\nThat is why design has always felt like the right field for me. It gives me a place to make things real, stay with hard problems, and shape experiences. That is what I bring into design leadership.\n\n\n",
  },
  {
    id: "ai-title",
    section: "Rebuilding the Design Process for AI",
    layout: "title",
    title: "Rebuilding the Design Process for AI",
    variant: "light",
    notes: "Next, I want to walk through a case study where I led the transformation of our design tech stack and delivery process.",
  },
  {
    id: "ai-intro",
    section: "Rebuilding the Design Process for AI",
    layout: "overview",
    title: "Rebuilding the Design Process for AI",
    subtitle: "I led an initiative to redefine how designers participated in the delivery process.",
    logo: "https://cdn.sanity.io/images/rmkwjgaf/production-churro/8a062a252fc22a70138c2cf2710d3a647757f857-717x164.svg?w=717&auto=format",
    items: [
      { label: "Role", title: "UX Manager", body: "" },
      { label: "Team", title: "16 designers", body: "across 3 product verticals" },
      { label: "Timeline", title: "4 weeks", body: "to v1 launch" },
    ],
    notes:
      "The result of that work was a Claude Code design tool that allowed designers to create realistic, design-system-aligned prototypes without setting up our full engineering environment.\n\nThe outcome was that designers could more meaningfully participate in the democratized world of AI prototyping while providing differentiated value to their peers and stakeholders.\n\nBut from a design leadership perspective, the more important story is how we got to that conclusion. My initial idea failed. And I needed to learn fast, bring several groups through a significant change, and build a new model that balanced speed, quality, and technical reality.\n\nI never thought I would one day set out to retire our Figma subscription. But we're well on our way. As the design double diamond started to compress and the Venn diagram of the trio roles started to collapse, it became obvious that design needed to evolve our tools and processes to continue providing value within our software delivery process at Optro.\n\nSome background, Optro is an enterprise risk and compliance software company where I lead a team of six designers working across product managers and engineering pods. I also support 2 other design managers across two adjacent design teams.\n\nFor context, earlier this year, engineering had adopted Claude Code and was starting to increase its capacity to deliver. At the same time, product managers were using tools like Replit and Lovable to create increasingly sophisticated prototypes independently of the UX team. Because only Claude was approved by security to connect to our code repositories, these product management prototypes escaped our design system guardrails and other design quality standards.",
  },
  {
    id: "ai-pressure",
    section: "Rebuilding the Design Process for AI",
    layout: "highlight",
    reversed: true,
    title: "Design caught in between",
    body: "We were at a point where the old ways of concepting were a bottleneck and increasingly disconnected from how the product was actually built.",
    notes:
      "This left design caught in between. We felt the pressure to deliver rapidly while remaining beholden to our high design standards for consistency, usability, and accessibility. Our traditional tools, like Figma, still produced high-quality design work, but they were becoming disconnected from where decisions were being made and where the product was being built.\n\nTo complicate matters, designers were also experimenting with these same AI prototyping tools, but unlike product managers, they would receive criticism from engineers when their AI prototypes didn't match their UI components exactly or when they didn't have Figma frames laid out for the team. It was very frustrating.\n\nProduct managers could move faster, but their prototypes often introduced inconsistent patterns, accessibility risks, and ideas that were difficult to implement. Engineers were moving faster because their AI tools were already integrated into the delivery process. Designers felt trapped by their design tools and processes, which were creating distance among them, product managers, and engineers.\n\nThat created an organizational risk for design. We were increasingly responding to decisions rather than shaping them.\n\nI framed this as more than a tooling issue. Design needed a way to keep pace with their pods while continuing to provide the design judgment that made our involvement valuable.",
  },
  {
    id: "ai-hypothesis",
    section: "Rebuilding the Design Process for AI",
    layout: "workflow",
    kicker: "Original hypothesis",
    title: "Move designers into the engineering environment",
    subtitle: "I believed this could improve several parts of the process at once.",
    images: [{ src: workflowAsset.url, alt: "Expected workflow diagram showing three design-to-ship stages with a design iteration feedback loop" }],
    notes:
      "My original bet was straightforward: move designers into the engineering environment.\n\nIf designers could work inside the real repositories, they could use the actual Luna components, experience technical constraints directly, and create concepts that were already close to implementation.\n\nInstead of producing pixels that engineers later translated, designers could build something real while they were still exploring.\n\nI believed this could improve several parts of the process at once.\n\nDesigners could explore deeper interactions rather than static screens. Engineers could evaluate the feasibility earlier. Customer research could test a more realistic experience. The technical design system would become the source of truth instead of something we tried to reproduce manually.\n\nI was careful about how I positioned this with the team. The goal was not to turn designers into engineers.\n\nThe goal was to bring design judgment into the environment where the product was being created. AI would absorb more of the technical execution while designers continued to focus on customer needs, interaction design, product positioning, and quality.\n\nIt was an ambitious bet, and strategically, I still believe it's a north star.\n\nOperationally, however, I had underestimated how much friction stood between designers and this goal.",
  },
  {
    id: "ai-prototype-cost",
    section: "Rebuilding the Design Process for AI",
    layout: "metric",
    title: "",
    metric: {
      eyebrow: "FIRST APPROACH",
      title: "Engineering Environment",
      label: "Time to first prototype",
      value: "40+ hrs",
      attributes: [
        { label: "Friction", value: "High", tone: "bad" },
        { label: "Learning curve", value: "Extreme", tone: "bad" },
      ],
      footnote: "A prototype that might have taken a few days in Figma required more than 40 hours to set up and build inside the actual product environment.",
    },
    notes:
      "We tested the approach with some of my most technically capable and AI-fluent designers.\n\nThey were the people most likely to succeed, but even they struggled.\n\nGetting access to the repositories was difficult. Local setup required significant engineering support. Designers needed to understand branching, pull requests, repository structure, local servers, and years of accumulated technical complexity.\n\nSeveral designers also had laptops that could not reliably run the engineering environment locally.\n\nA prototype that might have taken a few days in Figma required more than 40 hours to set up and build inside the actual product environment. The workflow was not accelerating design. It was burying designers in overhead.\n\nThat was the point where I had to reassess my own idea.\n\nIt would have been easy to ask the team to try harder, or continue investing because I had already advocated for the approach. Instead, I returned to the outcome I was trying to create.\n\nDesigners did not necessarily need the whole application. They needed to be closer to the parts that made their work useful: our components, tokens, interaction patterns, UX documentation, and enough functional behavior to test an experience.\n\nThe failure helped me reframe the opportunity.\n\nHow could we give designers a closer relationship with implementation without requiring them to inherit the complexity of the entire engineering environment?",
  },
  {
    id: "ai-pivot",
    section: "Rebuilding the Design Process for AI",
    layout: "visual",
    title: "The pivot",
    subtitle: "Separate the front-end experience from the application environment.",
    images: [{ src: pivotImageAsset.url, alt: "HTML5, JavaScript, and CSS3 shield badges" }],
    notes:
      "The pivot was to separate the front-end experience designers needed from the rest of the application environment.\n\nMy new bet: We create a lightweight prototyping tool and, within it, emulate our Luna design system components using HTML, CSS, and JavaScript, along with a labeling system so that Claude can easily reconcile HTML with the real components when it's time to implement.\n",
  },
  {
    id: "ai-workflow-change",
    section: "Rebuilding the Design Process for AI",
    layout: "wideImage",
    variant: "wine",
    title: "",
    images: [{ src: aiProcessSolutionAsset.url, alt: "AI process solution diagram showing the new design workflow" }],
    notes:
      "Claude's skills provided the intelligence around that environment. It could read our component documentation, understand the intended patterns, select appropriate components, build the HTML interactions, and compose them into working prototypes. \n\n\nThis is a high level architectural diagram of how it works. On the left, we have our technical design system, and an Claude skill can translate that into our working HTML library. From there another Claude skill consumes the design ask along with our UX documentation, and hands that content to yet another Claude skill that creates the working prototype. \n\nDoing it this way was a deliberate technical tradeoff.\n\nWe could have used the actual Ember front-end from the application, but that would have preserved many of the dependencies, hardware requirements, and setup issues that caused the original experiment to fail.\n\nThe lightweight model meant we were not generating production code directly. There would still be a translation step from the prototype into the application.\n\nBut AI coding agents made that translation much less expensive. Once a concept was validated, engineers could direct their coding agents toward a highly realistic prototype rather than interpreting static screens and written specifications.\n\nWe preserved what mattered most: speed, design quality, design-system alignment, and earlier technical conversation.\n\nWe removed what designers did not need: the backend, the local application server, complex dependencies, and most repository-specific knowledge.",
  },
  {
    id: "ai-workflow-compare",
    section: "Rebuilding the Design Process for AI",
    layout: "titleImage",
    title: "",
    images: [{ src: workflowCompare2Asset.url, alt: "Workflow comparison: traditional design vs AI-enabled design" }],
    notes:
      "The tool also changed the workflow around the design.\n\nIn the traditional model, a designer created screens in Figma, documented the intended behavior, handed the work to engineering, and then worked through the differences between the design and the implementation.\n\nEvery handoff introduced interpretation and rework trying to keep the Figma file in sync.\n\nIn the new model, a designer could use Claude to generate a working experience from our documented components and patterns. The designer and product manager could explore it together. We could test it with customers. Engineers could review the actual behavior, identify constraints, and estimate the work before implementation began.\n\nThe prototype became a shared object for the entire pod rather than a design artifact handed from one function to another. And further, once engineers implemented, the source of truth becomes the code, because designers can now pair-prompt with engineers to continue refinement.\n\nMy role was to prove that this model was feasible without making myself the permanent owner of the solution.\n\nI built enough of the initial concept to demonstrate the opportunity. I then handed the tool to one of my designers to develop, test, and improve as a real internal product.\n\nMy job shifted from builder to sponsor-and-coach. I set the direction, removed organizational barriers, created opportunities for testing, and helped the designer prioritize team feedback and focus on the goal. It was the first step toward shared ownership that would drive the success of adoption.",

  },
  {
    id: "ai-results",
    section: "Rebuilding the Design Process for AI",
    layout: "beforeAfter",
    title: "Results",
    comparison: {
      eyebrow: "By the numbers",
      before: {
        label: "Before",
        title: "Engineering Environment",
        metricLabel: "Time to first prototype",
        value: "40+ hrs",
        attributes: [
          { label: "Friction", value: "High", tone: "bad" },
          { label: "Learning curve", value: "Extreme", tone: "bad" },
        ],
      },
      after: {
        label: "After",
        title: "Claude Design Tool",
        metricLabel: "Time to first prototype",
        value: "~1 hr",
        attributes: [
          { label: "Friction", value: "Low", tone: "good" },
          { label: "Learning curve", value: "Low", tone: "good" },
        ],
      },
      footnote: "~40× faster from idea to working prototype",
    },
    notes:
      "The most visible outcome was speed.\n\nA prototype that required more than 40 hours in the application environment could now be created in about one hour. The tedium of stringing up an interactive prototype in Figma was basically eliminated because what this tool natively creates is a working front-end application.\n\nThat speed gave designers room to diverge.\n\nInstead of investing most of their available time in a single polished direction, they could explore multiple approaches, compare them, and bring stronger options to product discussions. In fact, this was one way designers extended the functionality of this tool, they created a skill that faciliated multiple concepts.\n\nThe prototypes also improved collaboration with engineering. Engineers could interact with the proposed behavior, identify technical constraints earlier, and enter scoping conversations with concrete details rather than relying on static layouts.\n\nBecause the prototypes were deeply functional, we could test more complete workflows with customers. That led to richer feedback and greater confidence in the decisions we made before implementation.\n\nThe tool also improved design-system compliance. Claude handled many routine components and pattern decisions automatically, so designers were more likely to begin from layouts that met our standards. Departing from Luna became a conscious design decision rather than an accidental inconsistency.\n\nThat also supported accessibility. Greater use of our approved components increased alignment with our WCAG requirements, which mattered directly to strategic enterprise customers that had dollars tied to AA compliance.\n\nOne of my favorite achievements is within 2 weeks of what I'd call full GA across the entirety of the UX organization, Figma Make activity went to zero.\n\nBut, most importantly, design was again able to keep pace with delivery without sacrificing the qualities that make the design discipline valuable.",
  },
  {
    id: "ai-influence",
    section: "Rebuilding the Design Process for AI",
    layout: "influence",
    title: "I influenced through evidence, partnership, and shared ownership.",
    constituents: [
      "Procurement and infrastructure",
      "Designers",
      "Design managers",
      "Product managers and engineering pods",
    ],
    notes:
      "Influence was a key reason that this initiative was successful. Each stakeholder group needed something different from me.\n\nWith engineering leadership, infrastructure, and procurement, I needed to address concerns about repository access, security, tool approval, and the interaction between design and engineering systems. While pursuing my original bet, I had extensive conversations with engineering managers and directors about their concerns with non-engineers potentially submitting PRs. I positioned this initative as a controlled way to reduce delivery friction, not unrestricted access or an attempt to have designers bypass engineering standards. I made sure to hear their concerns and document how we would navigate it, which got me enough buy-in to continue.\n\nWith my own team, the challenge was confidence and capacity. Designers had already experienced significant change through tools like Replit and were understandably skeptical of another new workflow. I began with the designers who were most curious and technically comfortable, created visible examples of success, and used peer support rather than mandating immediate adoption.\n\nI also needed the other design managers to support a consistent approach across their teams. Without shared practices, we would simply create another fragmented tool ecosystem. I used a bottom-up approach by having my team share their results in our all-team riffing sessions, which created curiosity and demand that I could leverage.\n\nThe conversation with product managers was different.\n\nI did not tell them to stop prototyping. That would have created territorial conflict and ignored the value they were getting from those tools.\n\nInstead, I demonstrated that prototypes created in partnership with designers performed better in usability research, adhered more consistently to our design system, and were easier for engineering to evaluate. This encouraged collaboration.\n\nThe message was not, \"Only designers are allowed to design.\"\n\nThe message was, \"You will get a stronger and more compelling outcome when design is an active partner.\"",
  },
  {
    id: "ai-leadership",
    section: "Rebuilding the Design Process for AI",
    layout: "highlight",
    reversed: true,
    title: "Leadership means holding your vision firmly and the solution loosely.",
    body: "Leadership means holding your vision firmly and the solution loosely.",
    notes:
      "This initiative reflects how I handle adversity.\n\nThe original approach failed, but my perspective is that failure is just an opportunity to learn, grow, and try again. Combined with my tenacity for solving problems, I stayed motivated to search for a workable path, and ultimately succeeded.\n\nThere are several things I believe I did well.\n\nI failed fast and limited the cost of the original experiment. I chose technically confident designers as early partners rather than forcing the entire team through an immature process. I created ownership by handing the tool to a senior designer after proving the concept. And I avoided turning product prototyping into a territorial fight. I focused on making design a more valuable partner.\n\nThere are also things I would do differently.\n\nI initially focused on creating the tool and steering the project once it was delegated to my design team. I also spent time evangelizing product managers while they were enthusiastically adopting their own prototyping tools. However, I did not fully investigate how engineers used Figma for versioning and specifications. A working product prototype is excellent for demonstrating an end-to-end experience, but it can change over time and does not automatically document every component state or situation as engineers would expect.\n\nIf I were to do this again, I would bring engineering into more of my earlier conversations. And while I don't think I would have changed the MVP. I would have had a better story to tell about backlogged features such as design versioning, specifications, and handoff conventions during the rollout. Designers are currently discussing how we can better support engineers without needing to go backward in our evolution.\n\nFurther, we locked into an HTML/JS approach fairly early, and I wonder if I had brought a few other designers into the fold earlier, maybe run a hackathon, would we would have built something different? It's always a balance between speed and team size.",
  },
  {
    id: "ai-conclusion",
    section: "Rebuilding the Design Process for AI",
    layout: "title",
    variant: "cream",
    title: "Shared design infrastructure for an AI-enabled organization",
    subtitle: "What began as an attempt to move designers into the engineering codebase became a reusable foundation that brought our design system into the AI tools our teams already use.",
    footer: "40+ hours → ~1 hour",
    notes:
      "What began as an attempt to move designers into the engineering codebase became something more valuable: shared design infrastructure for an AI-enabled organization.\n\nDesigners across three teams could use the same foundation, extend it for their needs, and contribute improvements back to the larger organization. Product managers, designers, and engineers gained a shared working model to explore, test, and evaluate together that drives toward code as our source of truth.\n\nFor me, that is what platform leadership looks like. It means identifying the common capability underlying individual team needs, establishing sufficient governance to protect quality and consistency, and leaving enough flexibility for teams to build on the foundation.\n\nThe final solution was not the one I originally imagined. But by holding on to the outcome, learning quickly, and distributing ownership, we created something more scalable than my original idea and gave design a stronger role in shaping and delivering products.",
  },
  {
    id: "intermission",
    layout: "visual",
    title: "Intermission",
    images: [{ src: intermissionAsset.url, alt: "Coffee cup and pause symbol illustration" }],
    notes: "Let me take a breadth. How are we doing, are there any questions I can answer so far? Alright moving on.",
  },
  {
    id: "scenario-title",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "title",
    variant: "light",
    title: "Scenario Planning for Enterprise Risk Teams",
    notes: "Next, I want to walk through a case study about scenario planning for enterprise risk teams.",
  },
  {
    id: "scenario-hero",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "scenarioHero",
    title: "Scenario Planning",
    subtitle: "Helping risk leaders turn uncertainty into action.",
    images: [{ src: scenarioPlanningHeroAsset.url, alt: "Scenario planning chart showing P10, P50, and P90 percentile risk values" }],
    notes:
      "Before I get into the leadership case study about a product that debuted last year called Scenario Planning, I want to define what scenario planning means in this context.\n\nOur customers are enterprise risk teams. Their job is to help their businesses understand what could go wrong, how severe the impact could be, and what actions the organization should take before those events happen.\n\nThe problem was that much of this work lived in qualitative risk conversations, spreadsheets, and disconnected planning artifacts. Teams could identify risks, but they struggled to model possible financial outcomes and turn that analysis into clear action.\n\nSo the product opportunity was to create a structured way for customers to build scenarios, estimate potential impact, understand a range of outcomes, and implement mitigation plans to reduce risk exposure.",
  },
  {
    id: "scenario-bowtie",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "screenshot",
    title: "Bow-tie canvas",
    images: [{ src: bowtieCanvasAsset.url, alt: "Bow-tie canvas showing causes, prevention controls, risk event, mitigation controls, and consequences" }],
    notes:
      "Let me walk you through the 3 major areas of Scenario Planning so you have some grounding as to what this product actually looks like as I walk through this case study.\n\nThe first major component is the bow-tie canvas. This helps users visualize the relationships around a central risk event: what could cause it, what controls are in place, what impacts it could create, and how those pieces connect.",
  },
  {
    id: "scenario-monte-carlo",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "screenshot",
    title: "Monte Carlo analysis",
    images: [{ src: monteCarloAnalysis33Asset.url, alt: "Monte Carlo analysis showing frequency distribution, cumulative probability, and confidence percentiles for risk impact" }],
    notes:
      "Once those relationships are defined, users can run a Monte Carlo analysis to understand the likelihood of different outcomes. If financial data is included, the analysis can estimate the potential dollar impact rather than treating risk as purely qualitative.",
  },
  {
    id: "scenario-monte-carlo-2",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "screenshot",
    title: "Monte Carlo analysis",
    images: [{ src: scenarioResponsePlan34Asset.url, alt: "Response action plan showing remediation tasks, owners, due dates, and costs for a tariff scenario" }],
    notes:
      "Once users understand their exposure, they can create a mitigation plan to reduce the likelihood or impact of the scenario. This is where the workflow shifts from analysis to decision-making: what should we do, how much will it cost, and how much risk remains?",
  },
  {
    id: "scenario-market-signal",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "highlight",
    reversed: true,
    title: "The market signal was ahead of customer maturity.",
    body: "The market signal was ahead of customer maturity. Customers could articulate the need, but couldn't show us a workflow.",
    notes:
      "The opportunity looked clear at first. Enterprise risk managers were asking for \"scenario planning\" by name.\n\nBut once we got into discovery, the challenge became obvious: None of our customers had a workflow we could observe, replicate, or validate against. Customers could articulate the need, but they could not show us the workflow. The market signal was ahead of customer maturity.\n\nThat ambiguity started to slow the project down. Product Management was hesitant to commit to a direction because the risk felt to big. Engineering was frustrated because they were ready to build, but there was no direction. Then our designer moved on to a new role, which left a gap on a high-pressure project that needed to be backfilled and onboarded quickly.\n\nAnd the stakes were visible. This was already a commitment for Audit&Beyond, our yearly industry conference.\n\nSo the challenge was not just designing a feature. It was helping the team make sense of an immature market signal and move toward a decision we could build around.\n\nThat is where my role as a design leader became important.",
  },
  {
    id: "scenario-my-role",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "threeCards",
    kicker: "my role",
    title: "My role",
    subtitle: "I connected research, product strategy, engineering constraints, and delivery realities.",
    items: [
      { label: "Strategy", title: "Created the conditions for the team to move from indecision to execution.", body: "" },
      { label: "Execution", title: "Worked hands-on with the PM, lead engineer, and UX researcher.", body: "" },
      { label: "Platform", title: "Negotiated architecture decisions and coached the new designer on Monte Carlo.", body: "" },
    ],
    notes:
      "My role was to lead the UX strategy and create the conditions for the team to move from indecision to execution.\n\nThe project started with conversations between the directors of product management and engineering and me. We reviewed strategic research from the UX organization, discussed the opportunity we were seeing in the market, and considered debuting the work at Audit&Beyond. We also had to be honest about the risks. The timeline was tight with so little thoroughly vetted. Even with those unknowns, we committed to delivering.\n\nFrom there, my role became much more hands-on. I worked directly with the product manager and lead engineer to keep the project moving while I backfilled and onboarded a new designer. I partnered with our UX researcher to shape the right kind of feedback loops, as traditional contextual interviews were insufficient when customers did not yet have a formal scenario-planning practice.\n\nI also worked with engineering leadership as new architecture questions emerged. We had to negotiate how those technical decisions would affect the workflow, the data model, and the user experience. At the same time, I coached the newly hired designer to think beyond the first release, especially around Monte Carlo analysis, because that capability had the potential to become useful beyond scenario planning.\n\nSo my contribution was not just managing the design work. It was connecting research, product strategy, engineering constraints, platform implications, and team dynamics so the team could make better decisions under pressure.\n\nThe next step was to help the team navigate the ambiguity.",
  },
  {
    id: "scenario-bowtie-prototype",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "titleImage",
    title: "A bow-tie prototype gave the team something real to challenge, refine, or build.",
    images: [{ src: bowtieWireframeAsset.url, alt: "Bow-tie wireframe prototype" }],
    notes:
      "The turning point was a bow-tie prototype.\n\nRather than waiting for certainty to land in my lap, I used the research we already had to create rough wireframes based on a bowtie analysis model. Customers had mentioned this methodology by name, and it had credibility because it was tied to established risk standards. It gave us a defensible starting point.\n\nI was not trying to solidify an approach. I actually wanted to fail fast and learn. I partnered directly with the engineering lead to turn those wireframes into a working prototype because it is much easier for a team to accept or reject something tangible than to keep debating an abstract concept.\n\nAt the same time, I was onboarding a new designer into a difficult situation. I made sure he understood the gaps in our customer knowledge, the project risk, and why I was using design artifacts as a forcing function. This became an important coaching moment. I didn't just hand him the project. I was showing him how design can influence a risk-averse product partner by making the decision smaller, more concrete, and easier to evaluate.\n\nThat prototype changed the conversation. It helped the product manager commit to a direction, gave engineering confidence that we could deliver a more interactive canvas experience, and moved us away from a simpler table-based approach that would not have captured the real value of scenario planning.\n\nFrom there, we had gained our footing. The next challenge was making sure the underlying model could support the experience without creating problems for the broader platform.",
  },
  {
    id: "scenario-data-arc",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "sideBySide",
    title: "Referencing shared data protected the user experience without overloading the core model.",
    images: [{ src: dataArcAsset.url, alt: "Data architecture diagram showing shared data references" }],
    notes: `This is where the project became more than a product workflow.

Optro had a long-standing problem with teams working in silos. That created redundant experiences, design system drift, and barriers to data integration across products, which were already major customer complaints.

I did not want Scenario Planning to repeat that pattern.

My position was that users needed to reference core objects that already existed in the system, like risks, issues, and controls. Engineering’s initial concern was real: full integration would create dependencies, overhead, and delivery risk, especially with the conference deadline approaching.

Their first proposal was that, because scenario plans are all hypothetical, users would want to create new hypothetical risks and controls to add to them. But that conflicted with our research. Customers did need to model hypothetical scenarios, but they also expected to reference real objects from their existing risk ecosystem and to create new ones.

When the designer escalated this to me, I worked with engineering leadership to better understand the technical concern. And I realized I had been biasing the conversation by leading with a very loaded term - full integration.

So I reframed the problem: what if the real requirement was not full integration? But instead, the ability for users to reference existing data?

That de-escalated the conflict. Engineering came back with a better approach: a unidirectional sync. Users could reference existing objects, while Scenario Planning could layer its own scenario-specific data on top without polluting the core data model.

That compromise met everyone’s needs. It protected the user experience, reduced engineering risk, kept us on track for delivery, and left the door open for deeper integration later.

A quarter later, another team used the same approach for another new product called Business Continuity. So this was not just a local design decision. It became a reusable pattern for how products across the ecosystem could connect to shared data without creating more fragmentation.`,
  },
  {
    id: "scenario-monte-carlo-engine",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "sideBySide",
    title: "Shaping Monte Carlo as a platform capability, not a one-off feature.",
    images: [{ src: monteCarloAnalysisAsset.url, alt: "Monte Carlo analysis screen from Scenario Planning showing summary metrics, significant factors, simulation histogram, and confidence analysis" }],
    notes: `And the data model was not the only platform-level decision. Scenario Planning was also the first implementation of a Monte Carlo analysis engine.

It was an important consideration because this could not be designed as a one-off calculation for a bow-tie canvas. If we got it wrong, the next team that needed financial analysis would end up rebuilding the same capability in a different place.

My role was to ensure design did not accidentally box engineering into the model's first UI implementation. I coached the designer to think less about the visualization and more about the data the engine needed to support.

And to drive that point home, I had him run a short workshop with his pod, including engineers, his product manager, another risk PM, and designers from other product areas. We explored where Monte Carlo analysis might show up beyond this first release.

One example was an EMEA use case in which the analysis examined the entire risk register to estimate the overall residual risk. That is very different from a bow-tie model, which focuses on the impact of a single risk event. Another example was a scenario-planning method based on quadrants rather than on a central event.

The workshop helped the team see the engine as a composable analytics capability, not a feature trapped within a single workflow. Engineering loved that we were thinking ahead, and these conversations helped clarify why extensibility mattered from a user experience and product ecosystem perspective.

So the leadership move here was subtle but important. We shaped the first implementation so it could serve Scenario Planning now, while preserving the ability for future teams to use the same analytics foundation in very different contexts.`,
  },
  {
    id: "scenario-impact",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "stats",
    title: "Delivered on time, with measurable business impact.",
    stats: [
      { value: "#1", label: "Most-requested demo at the Q3 Connected Risk Conference" },
      { value: "$240K", label: "New ARR in the following quarter" },
      { value: "$1.4M", label: "Additional cross-sell pipeline by Q1" },
    ],
    notes: `By the time Scenario Planning launched at Audit&Beyond, we had done more than ship a new workflow. We had created a bow-tie experience customers could understand immediately, a data model pattern that connected to the broader risk ecosystem, and a Monte Carlo foundation that future teams could build on.

The launch was one of the most talked-about products at the conference. Attendees responded strongly, our Gartner contacts referenced it repeatedly during panels, and it became one of the highest-traffic demos at the Innovation Station kiosks.

The business impact followed. In the next quarter, Scenario Planning booked $240K in new ARR and contributed to $1.4M in additional cross-sell pipeline by Q1.

We delivered a GA product launch on time while establishing patterns for shared risk data and financial forecasting that could support future products.`,
  },
  {
    id: "scenario-lessons-learned",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "titleImage",
    centered: true,
    title: "Lessons learned",
    subtitle: "AI has to shape the product from the beginning, not be added at the end.",
    images: [{ src: girlThinkingAsset.url, alt: "Illustration of a person thinking about AI" }],
    notes: `Looking back, I think I made the right calls for this project. I got the team unstuck, made smart technical tradeoffs, protected the user experience, and helped the team deliver on time. But there is a lesson I walked away with.

Late in the project, we postponed AI feature work to protect the conference deadline. I still think that was the right decision. The ideas came too late, and they were more additive than transformational. They might have added novelty, but they would not have meaningfully changed the customer outcome.

If AI is going to be transformational, it has to be part of the earliest product framing. By the time we were deep into Scenario Planning, we had already made foundational decisions about the bow-tie model, the data structure, the Monte Carlo workflow, and the release plan. Reopening the product around an AI-first approach at that stage would have meant reworking the foundation of the product at the exact moment when the team needed to converge and deliver.

That is the lesson for me. AI-first product strategy cannot be treated as a finishing layer. If it is going to change the customer experience, it has to shape the product from the beginning. I carry that mindset into new product work today.`,
  },
  {
    id: "scenario-leadership-insight",
    section: "Scenario Planning for Enterprise Risk Teams",
    layout: "highlight",
    reversed: true,
    title: "Good design management creates the conditions for alignment.",
    body: "Good design management creates the conditions for teams to see misalignment sooner, drive toward conclusions, and rally around a shared north star.",
    notes: `What this project reinforced for me is that design leadership is not just about producing the right experience. It is about creating the conditions for a team to make better decisions faster.

In this project, that meant stepping in when ambiguity was slowing everyone down. It meant using design artifacts to help a risk-averse product partner commit to a direction. It meant coaching a new designer through a difficult transition while modeling how design can influence cross-functional alignment.

It also meant knowing when to push and when to compromise. I pushed for connected customer data because the user experience required it. But I also listened when engineering showed me that full integration would create too much risk. The better answer came from reframing the problem together.

That is how I try to lead: I reduce ambiguity through collaboration, protect the customer experience, respect technical reality, and keep the team moving.

The work succeeded because design helped the team align, not after the strategy was decided, but as the strategy was being formed.`,
  },
  {
    id: "conclusion",
    layout: "thanks",
    variant: "light",
    title: "Thank you",
    subtitle: "Leading from the intersection of customer need, product strategy, technical architecture, and design quality.",
    notes: `This presentation, at the end of the day, is meant to answer the question “Why am I the best candidate for AutoDesk?” so I’ll close by connecting this story directly to platform leadership.

I have led teams through real customer ambiguity, real delivery pressure, and real technical constraints. That has shaped how I think about platform leadership. To me, platform is not separate from product work. It shows up in the decisions that make product experiences more connected, reusable, and scalable over time.

Scenario Planning is a good example. On the surface, this was a product launch. But underneath it, we were making platform decisions: how teams should reference shared data, how product-specific context should be layered without polluting core objects, and how a Monte Carlo engine could support future financial analysis beyond one workflow.

That is the kind of platform leadership I bring. I know how to identify when a product decision is becoming a system decision. I know how to protect the customer experience while respecting technical reality. And I know how to bring product, engineering, research, and design into alignment when the right answer requires compromise.

Platform design is not only about internal systems or reusable components. It is about making powerful capabilities extensible, coherent, and valuable across many products and many kinds of users.

That is where I believe I can be successful: leading from the intersection of customer need, product strategy, technical architecture, and design quality.

Thank you, and I'm happy to answer any additional questions.`,
  },
];
