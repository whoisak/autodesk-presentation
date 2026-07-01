
# Design leadership interview deck — dynamic demo

A working slideshow app matched to your akennedyfoster.com aesthetic, with a Google Slides–style presenter mode you can use over Zoom. Populated with realistic demo content mirroring the interview prompt so you can judge whether it's worth investing in the full thing.

## What you'll be able to do

- **Edit view** — click through slides, see thumbnails, edit script/notes per slide
- **Present** — hit "Present" and get two synced surfaces:
  - **Audience popout window** (share this Zoom-side): fullscreen slide only, no controls, no script. Follows presenter automatically via BroadcastChannel.
  - **Presenter view** (your screen): current slide, next slide preview, full scrolling script for the current slide, elapsed timer, slide progress (e.g. "3 / 14"), and prev/next controls.
- **Keyboard**: ← → / Space to navigate, `F` fullscreen, `Esc` exit, `P` open popout.
- **URL-driven** — refresh keeps you on the same slide; the popout auto-syncs.

## Demo content (~14 slides, matching the interview brief)

1. **Title** — "Design leadership at [Company]" + name/date
2. **Agenda** — 40-min structure: story (5) · case studies (35) · Q&A (20)
3. **My story** — path into design leadership (short narrative)
4. **Values & leadership style** — 3 principles as cards
5. **How teams describe me** — pull quotes
6. **Case Study 1 — Opportunity** — the problem, customer, org context
7. **Case Study 1 — My role & team** — team shape, how I shaped the work
8. **Case Study 1 — Approach** — framing, strategy vs. user needs vs. constraints
9. **Case Study 1 — Key decisions & tradeoffs** — 2–3 pivotal calls
10. **Case Study 1 — Outcome & what I'd do differently**
11. **Case Study 2 — Opportunity + approach** (condensed)
12. **Case Study 2 — Influence & outcome**
13. **Leadership takeaways** — what these shaped in how I lead
14. **Thank you / Q&A**

Every slide ships with 150–300 words of realistic script content in the notes panel so you can test the reading experience end-to-end.

## Visual direction (matches your portfolio)

- Warm cream background `#f5f0e8`, deep burgundy accent `#7a2e3f`, charcoal text
- Serif display for titles (Fraunces), sans for body (Inter), mono for accents (JetBrains Mono) — matches the `~/ashley.intro.tsx` terminal motif from your site
- One consistent motif reused across slides: a small mono `$` prompt above each slide title, subtle card borders, generous whitespace
- Slides render at fixed 1920×1080 and scale to fit any window (so the popout looks identical on Zoom regardless of screen size)

## Technical notes

- TanStack Start routes: `/` (deck editor + presenter), `/present/audience` (popout target)
- Slide content lives in a typed `slides.ts` array — easy for you to edit later
- `BroadcastChannel('deck-sync')` keeps presenter ↔ popout in lockstep; falls back to `localStorage` events
- Fixed-resolution ScaledSlide component (1920×1080 → transform: scale) so audience view is pixel-identical to what you designed
- No backend needed for the demo — everything client-side. If you decide it's worth building for real, we can add Cloud persistence, multi-deck support, and live editing later.

## Out of scope for this demo

- Rich text editing of slide content in-app (edit `slides.ts` directly for now)
- Drag-to-reorder, multi-deck management, auth
- Drawing/annotation, laser pointer, embedded video
