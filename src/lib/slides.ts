export type SlideLayout =
  | "title"
  | "agenda"
  | "prose"
  | "cards"
  | "quotes"
  | "twoColumn"
  | "stats"
  | "thanks";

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
      { label: "05 min", title: "My story", body: "Path into design leadership, and the values underneath it." },
      { label: "20 min", title: "Reframing the design process for AI", body: "How a simple prototype of a prototyping tool changed our entire design stack." },
      { label: "15 min", title: "Scenario Planning for Enterprise Risk", body: "How design management makes or breaks a new product launch." },
      { label: "20 min", title: "Q&A", body: "Where I'd love to go wide — pressure-test anything you saw." },
    ],
    notes:
      "Keep this short — 45 seconds max. The agenda isn't the content, it's the contract.\n\n\"I've structured the hour around two recent cases where design leadership was the decisive factor. First, how a tiny AI-prototyping experiment reframed our entire design stack — and what I learned about letting the work lead the org. Second, how a scenario-planning process for an enterprise-risk launch either survives or collapses on design-management discipline. We still have plenty of room for questions, so interrupt anytime.\"\n\nTransition line to the next slide: \"Let me start with how I got here — because it shapes the way I approach both cases.\"",
  },
  {
    id: "story",
    section: "My story",
    layout: "prose",
    title: "I came to design leadership through repair, not ambition.",
    body:
      "My first design job was cleaning up a checkout flow that was losing the company a million dollars a quarter. I wasn't senior. I wasn't supposed to lead it. But the team was stuck, so I started running the working sessions, and I noticed something: the design wasn't the problem. The disagreement was the problem.\n\nThat's the thread through everything since. I lead because I like the work of getting a room aligned enough that great craft becomes possible — and because I think that job is under-served in most product orgs. My teams would tell you I'm calm in ambiguity, direct in one-on-ones, and stubborn about the things that don't compromise: research contact with real users, and time protected for craft.",
    notes:
      "This is the slide where you're most tempted to read. Don't. Look at the camera.\n\nBeats to hit:\n1. The repair story — say it plainly, don't over-narrate.\n2. \"The design wasn't the problem. The disagreement was the problem.\" — pause after this. It's the line the panel will remember.\n3. Land on the two non-negotiables: user contact + protected craft time. These come back in both case studies, so plant them now.\n\nDo NOT list your resume. They've read it. If you feel yourself drifting into \"and then I went to…\", cut yourself off and move on.\n\nTime check: you should be leaving this slide at ~2:30 in.",
  },
  {
    id: "values",
    section: "How I lead",
    layout: "cards",
    title: "Three commitments I make to every team.",
    items: [
      {
        label: "01",
        title: "Clarity before craft.",
        body: "I'd rather ship a smaller thing we all understand than a beautiful thing we don't. Alignment is a design deliverable.",
      },
      {
        label: "02",
        title: "Autonomy with a spine.",
        body: "Designers own their surface. I own the standards. Feedback is direct, frequent, and never a surprise in a review.",
      },
      {
        label: "03",
        title: "Evidence over opinion — including mine.",
        body: "The strongest argument in the room should win, and the fastest way to test whose argument is strongest is to put it in front of a user.",
      },
    ],
    notes:
      "Don't read the cards. The panel can read. Your job here is to say the thing behind each card.\n\nCard 1 — \"Clarity before craft\" — tell the story of the roadmap you cut in half at [previous company] because two teams were shipping conflicting mental models. That's what this looks like in practice.\n\nCard 2 — \"Autonomy with a spine\" — mention your weekly design review format. One-on-ones for feedback, group review for craft, never mixed. This is the piece of your leadership that people are most surprised by.\n\nCard 3 — \"Evidence over opinion\" — the moment you killed your own favorite direction after three usability sessions. Naming that keeps the panel from thinking you're just performing humility.",
  },
    {
    id: "team-view",
    section: "Team view",
    layout: "quotes",
    title: "What my last three teams said, unprompted.",
    quotes: [
      {
        text: "Ashley makes the room safe enough to be wrong out loud. That's why we move fast.",
        attribution: "Staff Designer, Payments",
      },
      {
        text: "She'll defend the team's time like a lawyer, then hold us to a higher bar than anyone else would dare.",
        attribution: "Design Manager, Growth",
      },
      {
        text: "The rare design leader who my engineers actually ask for in the room.",
        attribution: "Director of Engineering",
      },
    ],
    notes:
      "Optional slide — cut this if you're running long. But if you have time, it lands.\n\nQuick framing: \"These are from 360s in my last two roles. I picked them because they don't agree with each other, and I think that's honest.\"\n\nThe engineering quote is the one that matters for this panel — most design leaders don't have engineers advocating for them. Don't oversell it. Just let it sit.\n\nTransition: \"Okay — let me get into the work. First case study is the one I'm proudest of and also the one I'd do most differently.\"\n\nTime check: leaving here around 5:00.",
  },
  {
    id: "cs1-title",
    section: "Case study 01",
    layout: "title",
    kicker: "Reframing the design process for AI",
    title: "Reframing the design process\nfor AI",
    subtitle: "How a simple prototype of a prototyping tool changed our entire design stack.",
    footer: "Optro  ·  H1 2026",
    notes:
      "This work took place during the first half of 2026 as part of my role as Senior Product Design Manager at Optro.\n\nAI was rapidly changing how products were conceived and built. Engineering teams were accelerating through coding agents like Claude, while platforms like Replit were making it possible for almost anyone to create convincing product concepts and prototypes.\n\nMy customer in this project was the Optro design team. They were highly capable designers, but the tools and processes around them were no longer keeping pace. Traditional design workflows were becoming a bottleneck, and designers were getting further away from the code, components, and implementation decisions that ultimately shaped the product.\n\nThe team faced a difficult tradeoff. Lightweight AI tools supported fast exploration, but their outputs often ignored our design system and technical constraints. Working directly in the engineering environment gave designers greater accuracy and influence, but Git, local setup, and repository complexity made early ideation too slow.\n\nThe problem I set out to solve was how to close that gap. Designers needed a way to move at the speed AI was enabling while staying connected to the real product, preserving design quality, and continuing to influence what engineering delivered.",
  },
];
