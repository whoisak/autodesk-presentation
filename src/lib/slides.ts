import leatherworkAsset from "@/assets/leatherwork.jpg.asset.json";
import croissantsAsset from "@/assets/croissants.jpg.asset.json";
import gardenAsset from "@/assets/garden.jpg.asset.json";

export type SlideLayout =
  | "title"
  | "agenda"
  | "prose"
  | "cards"
  | "quotes"
  | "twoColumn"
  | "stats"
  | "thanks"
  | "threePhotos"
  | "editorialPhoto";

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
  images?: { src?: string; alt: string; caption?: string; tag?: string }[];
  footer?: string;
  reversed?: boolean;
  mirrored?: boolean;
  notes: string;

};

export function slideBg(slide?: { reversed?: boolean } | null) {
  if (!slide) return "var(--slide-bg-cream)";
  return slide.reversed ? "var(--slide-bg-wine)" : "var(--slide-bg-cream)";
}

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
    reversed: true,
    notes: "",
  },
  {
    id: "make-things",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    kicker: "Leatherwork",
    title: "I like to make things",
    images: [
      { src: leatherworkAsset.url, alt: "Leatherwork knife sheath with red stitching", caption: "ONE OF THE MOST COMPLEX PIECES I'VE BUILT" },
    ],
    notes:
      "I've always liked making things. Not just having ideas, but doing the work until there's something real in front of me. Leatherwork is one of my newer hobbies. This is one of the first items I sold, and when I was commissioned, I didn't know how I was going to make it, and that was what was so satisfying — the 10 or 15 iterations that continually improved to get to something I am incredibly proud of.",
  },
  {
    id: "bake-things",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    mirrored: true,
    title: "I like to bake things",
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
    title: "I like to grow things",
    images: [
      { src: gardenAsset.url, alt: "Vegetables growing in raised garden beds", caption: "SUMMER HARVEST FROM THE RAISED BEDS" },
    ],
    notes:
      "I've always had something growing, whether a single tomato plant potted on the patio or raised beds I now maintain. Growing vegetables takes a frustrating amount of patience, but if you consistently take care of your plants, the payoff is amazing. I only eat summer tomatoes, and Tennessee can grow ridiculously hot peppers. I have an ever-expanding list of hobbies, but they all have something in common: something didn't exist, and now it does because I cared enough to learn, practice, and follow through.",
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
