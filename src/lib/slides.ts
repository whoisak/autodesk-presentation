export type SlideLayout =
  | "title"
  | "agenda"
  | "prose"
  | "cards"
  | "quotes"
  | "twoColumn"
  | "stats"
  | "thanks"
  | "threePhotos";

export type Slide = {
  id: string;
  layout: SlideLayout;
  section?: string;
  kicker?: string;
  title: string;
  subtitle?: string;
  body?: string;
  items?: { label?: string; title: string; body: string }[];
  quotes?: { text: string; attribution: string }[];
  left?: { title: string; body: string };
  right?: { title: string; body: string };
  stats?: { value: string; label: string }[];
  images?: { src?: string; alt: string; caption?: string }[];
  footer?: string;
  notes: string;
};

export const slides: Slide[] = [
  {
    id: "title",
    section: "Introduction",
    layout: "title",
    kicker: "$ for autodesk",
    title: "Design leadership\n",
    subtitle: "Building and mentoring high-performing design teams with servant leadership, autonomy, and accountability.",
    footer: "Ashley Kennedy-Foster  ·  July 2026",
    notes:
      "Take a breath. Smile. Wait for everyone's video to settle before you start.\n\nOpen: \"Thanks for making the time today. I'm going to spend about five minutes on my story, then walk you through two case studies that I think show how I actually lead — not just what I've shipped. I'll leave plenty of room for questions at the end, and please jump in if something sparks a follow-up.\"\n\nShare screen check: confirm the panel can see the slide clearly, and that you're on the audience popout window — the presenter view stays on your laptop.",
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
      "Keep this short — 45 seconds max. The agenda isn't the content, it's the contract.\n\n\"I've structured the hour around two recent cases where design leadership was the decisive factor. First, how a tiny AI-prototyping experiment reframed our entire design stack — and what I learned about letting the work lead the org. Second, how a scenario-planning process for an enterprise-risk launch either survives or collapses on design-management discipline. We still have plenty of room for questions, so interrupt anytime.\"\n\nTransition line to the next slide: \"Let me start with how I got here — because it shapes the way I approach both cases.\"",
  },
  {
    id: "draws-title",
    section: "What Draws Me to Design",
    layout: "title",
    title: "What Draws Me to Design",
    notes: "",
  },
  {
    id: "make-things",
    section: "What Draws Me to Design",
    layout: "prose",
    title: "I like to make things",
    notes: "",
  },
  {
    id: "no-problems",
    section: "What Draws Me to Design",
    layout: "prose",
    title: "I don't like living with problems",
    notes: "",
  },
  {
    id: "hard-things",
    section: "What Draws Me to Design",
    layout: "prose",
    title: "I'm drawn to hard things",
    notes: "",
  },
  {
    id: "meaning",
    section: "What Draws Me to Design",
    layout: "prose",
    title: "I notice the meaning in experience",
    notes: "",
  },
  {
    id: "intersection",
    section: "What Draws Me to Design",
    layout: "prose",
    title: "Design sits at the intersection",
    notes: "",
  },
];
