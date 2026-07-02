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
    kicker: "$ cat agenda.md",
    title: "How I'll use the hour",
    items: [
      { label: "05 min", title: "My story", body: "Path into design leadership, and the values underneath it." },
      { label: "35 min", title: "Two case studies", body: "One deep-dive on a zero-to-one platform bet. One shorter on turning around a struggling team." },
      { label: "20 min", title: "Q&A", body: "Where I'd love to go wide — pressure-test anything you saw." },
    ],
    notes:
      "Keep this short — 45 seconds max. The agenda isn't the content, it's the contract.\n\n\"I've built this around what you asked for in the brief: how I think, how I lead through ambiguity, how I partner cross-functionally, and how I drive impact. If at any point you want me to go deeper on a decision or skip ahead, please say so — this is your hour more than mine.\"\n\nTransition line to the next slide: \"Let me start with how I got here — because it shapes everything that comes after.\"",
  },
  {
    id: "story",
    section: "My story",
    layout: "prose",
    kicker: "01 · my story",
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
    kicker: "02 · how i lead",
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
    kicker: "03 · how teams describe me",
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
    id: "cs1-opportunity",
    section: "Case study 01",
    layout: "twoColumn",
    kicker: "case study 01 · the opportunity",
    title: "A platform bet that nobody wanted to make.",
    left: {
      title: "The problem",
      body: "Our SMB customers were churning at 4× the enterprise rate — not because the product didn't work, but because onboarding assumed a team of ten. One-person shops were bouncing before they ever saw value. Sales knew it. Support knew it. Nobody owned it.",
    },
    right: {
      title: "The bet",
      body: "Rebuild onboarding as a product surface, not a marketing flow — and use it to seed a self-serve motion the company had spent three years arguing about. Six-person design team, twelve months, no dedicated PM at the start.",
    },
    notes:
      "This is where the panel decides whether they trust your judgment. Set the scene carefully.\n\nStart with the shape of the problem, not the solution. \"4× churn\" is the number that hooks them — say it slowly.\n\nThen name the political reality: three years of arguing, no PM, no clear owner. Design leaders who pretend the org was neat are less credible than ones who describe it as it was.\n\nDo NOT bury the lede on the bet. The bet was: treat onboarding as a product. That reframe is the whole case study in one sentence.\n\nQuestion you'll likely get: \"Why design leading this instead of PM?\" Have your answer ready — because the risk was a UX risk, not a market risk, and design was closest to the evidence.",
  },
  {
    id: "cs1-role",
    section: "Case study 01",
    layout: "twoColumn",
    kicker: "case study 01 · my role",
    title: "Six designers, one very unclear mandate.",
    left: {
      title: "How I shaped the team",
      body: "Two IC pods (activation + first value), one systems designer floating, one researcher embedded. I pushed hard for the researcher — that was the fight I picked first, before any pixels moved.",
    },
    right: {
      title: "How I shaped the work",
      body: "Week one: I killed the existing spec. Week two: three of us shadowed twelve SMB owners on real setup calls. The mandate went from \"redesign onboarding\" to \"remove the six things that made a solo owner feel stupid.\"",
    },
    notes:
      "The move to highlight here is killing the spec in week one. That's the leadership beat.\n\nBe honest about the friction: my VP was not thrilled. My PM counterpart was less thrilled. But I had two things: the churn data, and a two-week runway to re-frame it before the roadmap review.\n\n\"Making a solo owner feel stupid\" — this is the reframe that unlocked everything. It moved the conversation from feature completeness to emotional experience. That's what design leadership sounds like in practice.\n\nIf asked \"How did you get the researcher approved?\": I traded scope. I gave up a designer headcount to get a researcher headcount, and I told my team why, and I told them it was temporary. That trust is why they followed me into the harder pivots later.",
  },
  {
    id: "cs1-approach",
    section: "Case study 01",
    layout: "cards",
    kicker: "case study 01 · approach",
    title: "How we held four forces in tension.",
    items: [
      {
        label: "user",
        title: "Weekly contact, no exceptions.",
        body: "Every designer on the team ran at least one SMB session every week. I ran the tape for the first six weeks so nobody could delegate empathy up.",
      },
      {
        label: "biz",
        title: "One metric, negotiated hard.",
        body: "Day-7 activation. Not signups, not NPS. I spent a week with finance turning it into a dollar number, then we made every review defend against it.",
      },
      {
        label: "tech",
        title: "Constraints in the room, early.",
        body: "Two engineers sat in every design review from week three. Slower reviews, dramatically faster builds. Net win by month two.",
      },
      {
        label: "strat",
        title: "One roadmap, publicly held.",
        body: "I published a single doc — problems, bets, kills — updated weekly. If a stakeholder wanted a change, the doc was where it happened, in front of everyone.",
      },
    ],
    notes:
      "This is the densest slide — don't try to cover all four cards evenly. Pick the two that fit the panel best.\n\nDefault picks:\n- \"Weekly contact\" (user) — because the brief specifically asks about user needs.\n- \"One roadmap, publicly held\" (strat) — because it's your most differentiated leadership move.\n\nOne story per card, max 60 seconds each:\n- User: the moment a designer came back from a session and killed her own two-week direction. Best proof that the practice was real.\n- Strategy: the head of sales tried to bolt on a feature in month four. The public doc meant we said no in writing, with the tradeoff visible. He respected it. Kept the relationship.\n\nSkip the tech card unless someone asks. Skip the biz card unless the panel is finance-heavy.",
  },
  {
    id: "cs1-decisions",
    section: "Case study 01",
    layout: "prose",
    kicker: "case study 01 · decisions & tradeoffs",
    title: "The three calls that mattered.",
    body:
      "One — we killed the guided tour in month three. It tested well and it was our biggest asset. But it was solving for a stakeholder anxiety, not a user problem. Cutting it freed the team to ship the empty-state work that actually moved activation.\n\nTwo — we shipped ugly on purpose. The first version of the new setup flow was under-designed on purpose, so we could learn where craft mattered before we spent it. My design team hated this for about six weeks. Then they didn't.\n\nThree — I said no to internationalization for the pilot. It cost us goodwill with the EMEA lead. It was the right call. We couldn't learn from a flow that was compromised in four languages before we knew if it worked in one.",
    notes:
      "This is the slide the panel will pull on hardest. Rehearse the three calls until they're conversational, not memorized.\n\nExpected pushback and your answers:\n\n1. \"How did you know the guided tour was stakeholder anxiety and not a user need?\" — Because we watched twelve sessions and not one user asked for it. Because activation on the tour cohort wasn't higher. Because when we asked users after the fact whether they remembered it, none did.\n\n2. \"Shipping ugly sounds risky.\" — It was. Two designers pushed back hard in the first week. I promised them we'd invest the craft budget once we knew where it belonged, and I kept that promise in month four. Naming the tradeoff up front is why the team trusted the sequence.\n\n3. \"How did you repair the EMEA relationship?\" — I flew out. I owned the tradeoff to his face. And I put his region first on the next quarter's roadmap in writing.",
  },
  {
    id: "cs1-outcome",
    section: "Case study 01",
    layout: "stats",
    kicker: "case study 01 · outcome",
    title: "What shipped, and what I got wrong.",
    stats: [
      { value: "2.4×", label: "Day-7 activation lift, SMB cohort" },
      { value: "38%", label: "Reduction in support tickets, first 30 days" },
      { value: "$14M", label: "Net-new ARR attributed, year one" },
    ],
    body:
      "What I'd do differently: I waited too long to hire a design manager under me. I ran two pods directly for eight months because I liked the proximity to the work — and by month six, my ICs were getting less of me, not more. The next hire I made in that org was the manager I should have made in month three.",
    notes:
      "The numbers land themselves. Don't oversell them. Say them, and pause.\n\nThe important beat on this slide is the self-critique. Panels for senior design roles are looking for two things: real results AND the ability to name what you got wrong without performing false humility.\n\n\"I liked the proximity to the work\" — that's the honest sentence. Say it. Every designer-turned-leader has some version of this failure mode. Naming yours specifically is how you signal you've actually reflected on it.\n\nIf they ask what you'd do the second time: hire the manager in month three even though you can't fully justify the headcount yet. Trade one senior IC role for it. That trade compounds.\n\nTime check: you should be leaving this slide at ~25:00. If you're at 30:00, cut case study 2 down to just the outcome.",
  },
  {
    id: "cs2-opportunity",
    section: "Case study 02",
    layout: "twoColumn",
    kicker: "case study 02 · faster read",
    title: "Turning around a team that had stopped shipping.",
    left: {
      title: "The situation I inherited",
      body: "A design team of nine on a mature enterprise product. Two managers had left in eighteen months. The team had lost trust with their PM partners, and their PM partners had responded by designing around them. Craft was still high — but influence was near zero.",
    },
    right: {
      title: "How I framed it",
      body: "This wasn't a design quality problem. It was a partnership problem, and design was going to have to move first because we couldn't wait for the org to change around us. Six months to rebuild trust, then earn the harder work back.",
    },
    notes:
      "Shorter case study — you have about seven minutes total for both remaining slides. Pace accordingly.\n\nThe key insight to name plainly: \"designed around\" is a specific phrase and product leaders in the room will recognize it immediately. It signals you understand the political geometry of a struggling design org.\n\nDon't blame the previous managers. Don't blame the PMs. Just describe the shape of what you walked into. The panel will draw their own conclusions and respect you more for the restraint.",
  },
  {
    id: "cs2-outcome",
    section: "Case study 02",
    layout: "twoColumn",
    kicker: "case study 02 · what changed",
    title: "Six months of small, visible wins.",
    left: {
      title: "What I actually did",
      body: "Restarted design review with PMs invited but not required — attendance went from zero to full in six weeks. Paired each senior designer with a specific PM on a specific initiative, tracked publicly. Killed two design-led projects that weren't earning their keep. Gave that headcount to product's top priorities, with strings.",
    },
    right: {
      title: "Where it landed",
      body: "By month six, three of the four PM leads were requesting design earlier in their cycles. By month nine, we had rebuilt enough trust that I could push back on scope again — and it stuck. The lesson: influence is a deposit-and-withdrawal system. You have to spend six months depositing before you get to withdraw once.",
    },
    notes:
      "The line to land: \"Influence is a deposit-and-withdrawal system.\" Say it, pause, move on. It's the sentence the hiring manager will quote in the debrief.\n\nExpected question: \"Killing design-led projects sounds risky for team morale.\" Your answer: I talked to every designer whose project I killed, individually, before the decision was public. I told them why, and I told them what they'd work on next. Two of the four were relieved. One was angry for a month. One is now a design manager on my team.\n\nIf asked which of the two case studies you're prouder of: case study two. It's easier to ship a big thing with a good team. It's harder to rebuild a good team.",
  },
  {
    id: "takeaways",
    section: "Takeaways",
    layout: "cards",
    kicker: "what these taught me",
    title: "Three things I lead by now.",
    items: [
      {
        label: "→",
        title: "Design's job is to be trusted, then to be right.",
        body: "In that order. You can't argue your way into influence you haven't earned in small commitments first.",
      },
      {
        label: "→",
        title: "The team's calendar is the strategy.",
        body: "What we protect time for — user contact, craft review, one-on-ones — is what we actually value. Everything else is a slogan.",
      },
      {
        label: "→",
        title: "Speed comes from clarity, not from cutting.",
        body: "The fastest teams I've run were also the ones who took the longest on framing. The rest compounds.",
      },
    ],
    notes:
      "Home stretch. Slow down here — this is where the panel decides how they'll describe you in the debrief.\n\nRead each card's title out loud. Then say one sentence more about it. That's it. Don't over-explain.\n\nThe third card — \"speed comes from clarity, not from cutting\" — is your closing thesis. Say it looking at the hiring manager, not at your notes.\n\nTransition line: \"That's what I've got. I'd love to hear what you want to pull on.\"",
  },
  {
    id: "thanks",
    section: "Q&A",
    layout: "thanks",
    kicker: "$ end presentation",
    title: "Thank you.",
    subtitle: "Questions welcome — pull on anything.",
    footer: "ashley@akennedyfoster.com  ·  akennedyfoster.com",
    notes:
      "You're done presenting. Now you're in conversation.\n\nStop sharing your notes side. Keep the slide up. Sit back. Sip water. Let them ask the first question.\n\nIf there's silence for more than five seconds, prompt: \"I'm happy to go deeper on either case study, or step out to how I'd approach the first ninety days here — dealer's choice.\"\n\nSaving that last prompt for after silence — not before — makes it feel confident, not needy.\n\nAt the end, thank each panelist by name if you can. That's the last thing they remember.",
  },
];
