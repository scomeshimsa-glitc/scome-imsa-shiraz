# Architecture & Design — SCOME | IMSA Shiraz

## Direction

A premium Persian RTL **academic field notebook / interactive digital booklet**. The visitor opens a cover-like entrance, then moves through six numbered pages. Each page reveals a useful idea, decision, comparison, or next step.

## Identity

The visual system uses deep navy for trust and academic focus, SCOME teal for participation and improvement, academic blue for structure, coral for reflective prompts, and paper-white surfaces for the booklet metaphor. IMSA Shiraz and SCOME logo slots are configurable in `config.js`. Because no official logo files were attached in the current project, the experience shows neutral fallback wordmarks rather than fabricating official marks.

## Experience architecture

- `index.html` contains the full-screen entrance gate, six stages, branch scenarios, local practice dossiers, interest cards, invitation screen, and footer references.
- `app.js` owns the state machine, branch scenario feedback, XP, badges, localStorage, identity slots, and final invitation behavior.
- `config.js` holds organization identity, faculty, logo paths, contact fields, social URLs, and project status.
- `styles.css` contains the booklet entrance, editorial layout, branch cards, responsive rules, accessible focus states, and reduced-motion behavior.
- `assets/` contains compressed educational photos and the neutral project mark used only for project metadata; official supplied logos should be placed here and configured without editing their files.

## Six-stage narrative

1. **پرسش:** a scenario demonstrates stakeholder thinking.
2. **SCOME:** introduces IFMSA, SCOME, the central partnership statement, and the local relationship.
3. **دو شاخه:** TMS and MES cards, each with examples and a scenario; a bridge shows their complementarity.
4. **در عمل:** five IMSA Shiraz-local possibilities, all status-labeled as proposed by default.
5. **نقش تو:** multi-select interest discovery and a non-diagnostic contribution summary.
6. **پیوستن:** the official invitation copy, no fabricated form/link, and a completion/badge state.

## Interaction principles

Progress is earned through meaningful actions. Incorrect answers never reduce progress. Branch answers award XP once per branch; badges unlock once; local selections persist; the reset control clears the v2 experience state. The invitation button acknowledges readiness without pretending to submit membership data.

## Sources

The educational framing is grounded in official IFMSA pages for SCOME, Teaching Medical Skills, and Medical Education Systems. The supplied digital booklet URL was reviewed only for interaction patterns: entrance reveal, page-like progression, and progressive content—not for copying graphics or text.
