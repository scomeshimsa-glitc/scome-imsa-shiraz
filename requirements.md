# Requirements — SCOME Interactive Experience

## Product goal

Build a coherent 5–7 minute Persian, RTL educational journey that helps medical students understand IFMSA, SCOME, the role of student stakeholders in medical education, local project opportunities, and ways to contribute.

## Required experience

- Six stages: The Question, Meet SCOME, Explore the Fields, SCOME at Our Faculty, Choose Your Mission, Join the Movement.
- The interface and visible content are Persian, with established English medical-education terms used sparingly where useful.
- Narrative interaction rather than a conventional brochure: scenario, feedback, exploration, mission panels, interest selection, personalized summary.
- Persistent progress indicator, stage completion states, smooth but restrained transitions, and navigation to revisit stages.
- Gamification that supports learning: XP, badges, knowledge check, no punishment, no leaderboard.

## Content requirements

- Stage 1 contains the exact core question and three answer options; B is the best response and A/C receive constructive feedback.
- Stage 2 accurately explains SCOME as an IFMSA standing committee and includes the five high-level areas supplied by the user.
- Stage 3 presents seven educationally organized SCOME-related fields. They must not be described as seven official subcommittees. Each field has explanation, importance, examples, and a reflection prompt.
- Stage 4 presents five faculty missions with problem, solution, implementation, outcome, collaborators, evaluation indicators, and explicit status labels. Default status is پیشنهادی until local configuration is changed.
- Stage 5 supports multiple selectable interests and generates a factual, non-diagnostic mission summary with a disclaimer.
- Stage 6 includes the supplied closing message and a configurable registration CTA. If no registration URL is configured, do not invent one.
- Include compact official IFMSA references and working links.

## Technical requirements

- GitHub Pages-friendly static project: HTML, CSS, JavaScript; no required backend.
- Mobile-first, RTL, semantic HTML, accessible contrast, keyboard-accessible controls, responsive layout, and reduced-motion support.
- No unnecessary dependencies. Use centralized `config.js` and data arrays in `app.js` for content editing.
- Use localStorage for progress, completed stages, XP, selected interests, earned badges, and explored fields/missions; include reset.
- Award XP only once per action. Avoid broken image placeholders.
- Include `public/manus-routes.json`, a README, deployment configuration, and a project logo metadata file.

## Local configuration defaults

- Local committee name: تیم محلی SCOME
- Faculty name: دانشکده پزشکی شما
- Registration URL: empty placeholder (must be configured before use)
- Contact: editable placeholder
- Project statuses: editable and default to پیشنهادی.
