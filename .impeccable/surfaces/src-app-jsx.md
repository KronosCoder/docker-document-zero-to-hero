---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: []
---

# Surface: Docker Zero to Hero — docs site (all routes)

Mode: Read. Audience: Thai React developer new to Docker, studying at a desk with a terminal open. Job: understand one concept per module, then run it on the sample project. Constraints: Lucide icons only, no emoji, ocean blue + whale mascot (user-pinned), light/dark toggle, copy buttons, progress, quizzes.

## Direction contract

THESIS: The course is a voyage through a harbour. Instead of a generic flat docs tree, the sidebar is a charted route whose stops fill as the reader completes modules. It refuses the category default of a grey tree sidebar with a purple accent and card grids.

OWN-WORLD: Nautical chart. Light ground is chart paper tinted toward sea (#F5F9FB), ink is deep-sea navy (#0E2A3B), harbour blue (#1A6BAE) for links and active state, buoy coral (#E5603F) for warnings, sea-glass teal (#1E8C80) for success. Dark is night-harbour navy (#0A1620) with lamp-blue (#63B6F2). Hairline depth contours (thin wavy rules) as section dividers. Rounded 10px corners, soft offset shadows. Mitr (rounded Thai/Latin) for headings, Anuphan for body, JetBrains Mono for code.

STORY: The reader always knows where they are on the route, reads a calm column, runs real code, checks understanding with a quiz, marks the stop done and sails on.

FIRST VIEWPORT: Left rail of about 280px: the whale wordmark, a progress count "x/18", then the route as a dashed vertical line with stop dots grouped under 5 part names. Top bar: breadcrumb, theme toggle. Main column ~70ch: module number + title in Mitr, a one-line summary, a meta row (read time, part). Right "On this page" TOC at wide widths. Home: whale illustration + course title + "Start module 1" primary button + the full route map.

FORM: Field-guide / nautical-chart documentation shell (position 1 of own list). Signature interaction: completing a module animates its stop filling and the route line drawing to the next stop. seed: none (direction pinned by the user brief: ocean blue + whale mascot, minimal, light/dark; per new-work a pinned direction beats the roll, so mode-read.md governed the build. concept-seed was run afterwards at the reviewer's request (mode read); it printed no SEED REFERENCE line and its assignment was not adopted because the brief pins this world. Roll waived by the user on 2026-11-28, in their words: "Skip it, keep mine").

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
