import leatherworkAsset from "@/assets/leatherwork.jpg.asset.json";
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
import charcuterieAsset from "@/assets/charcuterie.jpg.asset.json";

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
  | "editorialPhoto"
  | "summation";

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
  lines?: string[];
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
    kicker: "The art of bread",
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
    kicker: "HORTICULTURE",
    title: "I like to grow things",
    images: [
      { src: gardenAsset.url, alt: "Vegetables growing in raised garden beds", caption: "SUMMER HARVEST FROM THE RAISED BEDS" },
    ],
    notes:
      "I've always had something growing, whether a single tomato plant potted on the patio or raised beds I now maintain. Growing vegetables takes a frustrating amount of patience, but if you consistently take care of your plants, the payoff is amazing. I only eat summer tomatoes, and Tennessee can grow ridiculously hot peppers. I have an ever-expanding list of hobbies, but they all have something in common: something didn't exist, and now it does because I cared enough to learn, practice, and follow through.",
  },

  {
    id: "no-problems-ramekins",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    kicker: "3D PRINTING",
    title: "I don't like living with problems",
    images: [
      { src: ramekinsAsset.url, alt: "Two ramekins with a red 3D-printed stacking ring", caption: "RAMEKINS THAT NO LONGER WOBBLE" },
    ],
    notes:
      "I'm also wired to solve problems. Fusion 360 and my 3D printer are my tools of choice.\n\nI had these ramekins that stacked poorly and wobbled. There are probably millions of wobbly ramekins in the world, but mine don't wobble anymore. A small ring, printed once, ended a daily annoyance.\n\nI love capturing measurements, thinking through the best way to build out a model, and then peeling a tangible solution off the printer bed.",
  },
  {
    id: "no-problems-faucet",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    mirrored: true,
    kicker: "3D PRINTING",
    title: "Especially When They Can Be Fixed",
    images: [
      { src: faucetAsset.url, alt: "Bathroom faucet with a black 3D-printed spout extension redirecting water to the center of the sink", caption: "WATER WHERE YOUR HANDS ACTUALLY ARE" },
    ],
    notes:
      "Why do all bathroom faucets cram your hands to the back of the sink? I simply can not live that way.\n\nThis printout sends water to the center of the sink. Problem solved. It took a few iterations to get the angle right, but every time I wash my hands now, I feel a tiny hit of satisfaction.",
  },
  {
    id: "no-problems-waterfilter",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    kicker: "3D PRINTING",
    title: "Problem Solved",
    images: [
      { src: waterfilterAsset.url, alt: "3D-printed clip holding a faucet sprayer to fill a standing water filter hands-free", caption: "A TWO-MINUTE FILL, WITHOUT STANDING THERE" },
    ],
    notes:
      "Our standing water filter takes about two minutes to fill. Now I can do it hands-free with a small clip that holds the sprayer in place.\n\nIt's addictive enough that I sometimes go looking for problems to solve around the house. I've been a UX manager for quite some time, and I'm still surprised by the friction our customers live with. I think even small problems are worth solving — I love recognizing a problem, working through a solution, and then living in a world where the problem is gone.",
  },

  {
    id: "hard-things-mountain",
    section: "What Draws Me to Design",
    layout: "editorialPhoto",
    kicker: "HIKING",
    title: "I'm drawn to difficult things",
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
    title: "More than I could chew",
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
    title: "Pushing to the edge",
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
    title: "It's All Experience",
    images: [
      { src: wingedVictoryAsset.url, alt: "The Winged Victory of Samothrace sculpture at the Louvre, viewed from below", caption: "TWENTY MINUTES IN FRONT OF STONE" },
    ],
    notes:
      "I'm also very aware of how experiences affect me. Designers think about sequence, proportion, contrast, flow, and hierarchy. I notice those things constantly in my own life.\n\nThis is the Winged Victory of Samothrace at the Louvre. It is by far my absolute favorite sculpture I have ever experienced. I walked past many sculptures that day, but this one held me for twenty minutes. I could not fully explain why, but I could feel the wind that swept the fabric, and I could see the body taking the next step. It's amazing that an artist created this experience out of stone.",
  },
  {
    id: "meaning-sunrise",
    section: "What Draws Me to Design",
    kicker: "THE GREAT WIDE OPEN",
    layout: "editorialPhoto",
    mirrored: true,
    title: "Whether Accidental",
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
    title: "Or intentionally placed",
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
    lines: [
      "I like making things.",
      "I like solving problems.",
      "I like hard work.",
      "And I want to experience beauty and meaning.",
    ],
    notes:
      "So when I think about why I chose design, it feels less like a career I selected and more like the place where these parts of me naturally came together.\n\nI like making things. I like solving problems. I like hard work. And I want to experience beauty and meaning.\n\nUX gives me a way to bring all of that into my work. As a manager, I get even more satisfaction from helping other designers do the same: build curiosity into understanding, shape craft into clarity, turn persistence into progress, and make care useful to the people we serve.\n\nThat is why design has always felt like the right field for me. It gives me a place to make things real, remove friction, stay with hard problems, and shape experiences with care. That is also the lens I bring into design leadership.",
  },
  {
    id: "intersection",
    section: "What Draws Me to Design",
    layout: "prose",
    title: "Design sits at the intersection",
    notes: "",
  },
];
