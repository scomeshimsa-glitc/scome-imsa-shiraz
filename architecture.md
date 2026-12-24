# Architecture & Design — SCOME Interactive Experience

## Design options considered

- **Editorial clinical atlas** — 0.06 probability: calm navy/ivory reading surface with clinical annotations.
- **Learning-lab control room** — 0.04 probability: dense dashboards, technical grids, and instrument-like controls.
- **Field notebook / evidence trail** — 0.08 probability: a premium academic journey built from a vertical evidence rail, numbered observations, and tactile paper-like panels.

Chosen direction: **Field notebook / evidence trail**.

## Design movement

A contemporary editorial interpretation of a medical field notebook: quiet academic surfaces, measured typographic hierarchy, evidence tags, and a single teal “clinical marker” color. The interface feels like a guided study session rather than a marketing page.

## Core principles

1. **Curiosity before definition:** open with a real educational dilemma, then name SCOME.
2. **Evidence over hype:** every claim is concise, attributed or clearly marked as a local proposal.
3. **Progressive disclosure:** cards reveal details when the learner asks; long copy is segmented.
4. **Agency without pressure:** choices produce guidance and XP, never shame or competitive ranking.

## Color philosophy

Deep navy anchors trust and concentration; warm off-white keeps the experience readable like a study sheet; academic blue marks structure and links; teal is the ownable “improvement” color used for active progress, confirmed choices, and clinical highlights; coral is reserved for reflective prompts and subtle emphasis.

## Layout paradigm

A stable top navigation and progress rail frame one stage at a time. Stage content uses asymmetrical editorial compositions: a question column next to an answer panel, a central IFMSA → SCOME → Local → Project line, and wide mission dossiers instead of uniform card grids. On small screens the rail becomes a compact horizontal stepper.

## Signature elements

- Numbered **evidence markers** (`۰۱`–`۰۶`) beside each stage.
- A thin **progress pulse** that turns teal as learning actions are completed.
- **Dossier panels** with status stamps, metadata rows, and expandable sections.

## Interaction philosophy

Clicking should reveal useful information, not trigger decoration. Every action has a visible learning consequence: feedback, a new detail, an XP change, a completion state, or a personalized mission summary. Controls are native buttons/links and remain keyboard accessible.

## Animation

Use 180–320 ms ease-out transitions for panels, 400–650 ms stage entrances, and no looping motion. Progress pulses once on meaningful completion. Respect `prefers-reduced-motion` by disabling transforms and scroll effects.

## Typography system

Use Vazirmatn when available, then Tahoma/system sans fallbacks. Use 800 weight for high-impact Persian headlines, 700 for stage and card titles, 500–600 for labels, and 400/500 for body copy. Body line-height is 1.9; English terms use the same family and a slightly tighter line-height.

## Brand essence

A guided medical-education field notebook for students who want to understand, question, and improve the learning system around them. Personality: **precise, generous, activating**.

## Brand voice

Headlines are direct and thought-provoking; CTAs sound like invitations to participate, not promises. Examples: «قبل از راه‌حل، مسئله را ببین.» and «یک نقش را انتخاب نکن؛ یک مسیر مشارکت را کشف کن.»

## Wordmark & logo

The mark is a compact open-book / ECG hybrid: two navy pages form a shallow V and a teal pulse line crosses the fold. It is paired with the SCOME wordmark and the small descriptor «آموزش پزشکی با مشارکت دانشجو».

## Signature brand color

`#269A75` — **SCOME Teal**, representing educational improvement made visible through participation.

## Technical architecture

- Static HTML entry point with semantic stage sections.
- `styles.css` for all layout, responsive rules, motion, and accessible states.
- `config.js` for local committee/faculty/logo/registration/contact/status settings.
- `app.js` holds content data, state machine, rendering, event delegation, localStorage persistence, XP, badges, and reset behavior.
- `public/assets/` holds committed image assets and logo.
- `public/manus-routes.json` declares the root route for Preview and deployment checks.
- No framework, build step, or backend is required; GitHub Pages can serve the repository root directly.
