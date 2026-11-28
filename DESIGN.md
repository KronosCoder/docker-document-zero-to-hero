---
name: Docker Zero to Hero
description: A Thai Docker course read as a voyage on a nautical chart, with a charted route that fills as the reader sails on.
colors:
  harbour-blue: "#1a6bae"
  harbour-blue-deep: "#155a94"
  harbour-blue-soft: "#dcebf7"
  harbour-blue-line: "#a9cbe6"
  on-harbour-blue: "#ffffff"
  sea-glass-teal: "#16756b"
  sea-glass-teal-soft: "#dcf1ec"
  buoy-coral: "#a63c21"
  buoy-coral-soft: "#fbe8e1"
  lamp-amber: "#8a5a00"
  lamp-amber-soft: "#fdf0d5"
  chart-paper: "#f5f9fb"
  chart-paper-raised: "#ffffff"
  chart-paper-sunk: "#eaf2f7"
  rail-shallows: "#e8f1f7"
  deep-sea-ink: "#0e2a3b"
  ink-secondary: "#355366"
  ink-tertiary: "#587083"
  contour-line: "#cfdee8"
  contour-line-soft: "#e0eaf1"
  whale-blue: "#2f86c8"
  whale-belly: "#d8ecfa"
  code-ground: "#eef4f8"
  code-head: "#e2ecf3"
  code-ink: "#16364a"
typography:
  display:
    fontFamily: "Mitr, Anuphan, system-ui, sans-serif"
    fontSize: "clamp(44px, 6.4vw, 76px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Mitr, Anuphan, system-ui, sans-serif"
    fontSize: "clamp(30px, 4.2vw, 42px)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Mitr, Anuphan, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 500
    lineHeight: 1.35
  title-sm:
    fontFamily: "Mitr, Anuphan, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.35
  lead:
    fontFamily: "Anuphan, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.75
  body:
    fontFamily: "Anuphan, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Anuphan, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.5
  numeral:
    fontFamily: "Anuphan, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    fontFeature: "tnum"
  code:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  sm: "6px"
  md: "10px"
  lg: "16px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "14px"
  lg: "28px"
  xl: "48px"
  gutter: "64px"
components:
  button-primary:
    backgroundColor: "{colors.harbour-blue}"
    textColor: "{colors.on-harbour-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.harbour-blue-deep}"
    textColor: "{colors.on-harbour-blue}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "42px"
  button-ghost-hover:
    backgroundColor: "{colors.chart-paper-raised}"
    textColor: "{colors.deep-sea-ink}"
  route-stop-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  route-stop-link-active:
    backgroundColor: "{colors.chart-paper-raised}"
    textColor: "{colors.deep-sea-ink}"
  quiz-choice:
    backgroundColor: "{colors.chart-paper-raised}"
    textColor: "{colors.deep-sea-ink}"
    rounded: "{rounded.md}"
    padding: "11px 14px"
  callout:
    backgroundColor: "{colors.chart-paper-raised}"
    textColor: "{colors.deep-sea-ink}"
    rounded: "{rounded.lg}"
    padding: "16px 20px 16px 16px"
  code-block:
    backgroundColor: "{colors.code-ground}"
    textColor: "{colors.code-ink}"
    typography: "{typography.code}"
    rounded: "{rounded.lg}"
    padding: "16px 18px"
  module-number:
    backgroundColor: "{colors.harbour-blue}"
    textColor: "{colors.on-harbour-blue}"
    rounded: "{rounded.lg}"
    size: "56px"
---

# Design System: Docker Zero to Hero

## Overview

**Creative North Star: "The Charted Voyage"**

The course is a passage through a harbour, drawn on a nautical chart. Light mode is chart paper tinted toward the sea, ink is deep-sea navy, and the one working colour is harbour blue. Dark mode is the same chart at night: night-harbour navy with lamp-blue. Everything that marks progress (the route, the stops, the voyage bar, the completion bar) speaks in sea-glass teal, so "done" has one colour everywhere.

The page is a calm reading column (70ch) beside a rail that is not a file tree but a charted route: a dashed course line with stop dots, grouped by part. Density is relaxed because the body is Thai: long line-height, generous space between blocks, hairline borders instead of boxes on boxes. Ornament is cartographic and sparse: wavy depth-contour rules, dashed course lines, a whale mascot that appears on the home hero, as the wordmark mark, and as the face of the tip callout.

Depth is soft and ambient, never structural. Surfaces sit on the paper as raised white sheets with hairline contours; a soft shadow appears only on the active stop, hovered chart rows, the theme knob, and the open mobile rail.

**Key Characteristics:**
- Charted route as the signature: dashed course line, stop dots that fill teal, a teal segment that draws downward on completion.
- One working accent (harbour blue) plus semantic teal (done/right), coral (warning/wrong), amber (sun, property tokens).
- Mitr for headings, Anuphan for body and all numerals (tabular), JetBrains Mono for code only.
- Hairline borders, tinted grounds, 10-16px rounded corners, pill buttons.
- Wavy contour rule as the section divider.
- Full light/dark parity through CSS custom properties; every diagram colour comes from the same tokens.
- Lucide line icons only; no emoji.

## Colors

A cool sea palette: blue-tinted paper and navy ink, one harbour-blue accent, and three semantic hues each paired with a soft tinted ground. Every colour has a dark-mode counterpart defined on `:root[data-theme='dark']` (see the sidecar).

### Primary
- **Harbour Blue** (`harbour-blue`): links, active route stop, active TOC entry, primary button, module-number tile, step counters, list markers, the contour rule under the module title. Dark mode becomes lamp-blue.
- **Harbour Blue Deep** (`harbour-blue-deep`): hover state for links and the primary button only.
- **Harbour Blue Soft / Line** (`harbour-blue-soft`, `harbour-blue-line`): active rail row ground, highlighted file-tree rows, selection; the line tone draws link underlines, stop-dot rings, the home course line and the quiz contour rule.

### Secondary
- **Sea-Glass Teal** (`sea-glass-teal`, soft `sea-glass-teal-soft`): completion and correctness. Filled stop dots, the drawn route segment, the voyage progress fill, the completed module bar, right quiz answers, the "win" callout.

### Tertiary
- **Buoy Coral** (`buoy-coral`, soft `buoy-coral-soft`): warnings and wrong answers; the warn callout, wrong quiz choices, error strings in troubleshooting, the reset-progress hover.
- **Lamp Amber** (`lamp-amber`, soft `lamp-amber-soft`): the light-mode sun on the theme knob and hero, property tokens in code, the "sun" diagram box. Not a general accent.

### Neutral
- **Chart Paper** (`chart-paper`): page ground.
- **Raised Paper** (`chart-paper-raised`): cards, callouts, quiz choices, tables, figures, pager.
- **Sunk Paper** (`chart-paper-sunk`): recap, quiz result, table heads, inline code ground, theme-toggle track.
- **Rail Shallows** (`rail-shallows`): the route rail ground, one step bluer than the page.
- **Deep-Sea Ink / Secondary / Tertiary** (`deep-sea-ink`, `ink-secondary`, `ink-tertiary`): headings and body; supporting text and inactive rail links; meta, captions, stop numbers.
- **Contour Line / Soft** (`contour-line`, `contour-line-soft`): hairline borders and dividers; the soft tone separates rows inside a container.
- **Whale Blue / Belly**: reserved for the mascot illustration.
- **Code Ground / Head / Ink**: code blocks and their title bars, with a seven-token syntax palette in the sidecar.

### Named Rules
**The Teal Means Done Rule.** Sea-glass teal is spent only on completion and correctness. Anything that is not "finished" or "right" never wears it.

**The Tinted Pair Rule.** Every semantic hue appears as a soft ground plus a hairline mixed from the hue (about 35% hue into the line colour), with the full-strength hue reserved for the icon tile and title text.

## Typography

**Display Font:** Mitr (with Anuphan, system-ui)
**Body Font:** Anuphan (with system-ui)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, Cascadia Code), for code only

**Character:** Mitr is rounded and friendly in both Thai and Latin, giving headings a nautical-signage warmth; Anuphan is a clean, open Thai text face that carries the long reading column and every number.

### Hierarchy
- **Display** (600, clamp(44px, 6.4vw, 76px), 1.08, -0.02em): home hero title only.
- **Headline** (500, clamp(30px, 4.2vw, 42px), 1.3, -0.01em): module title beside the number tile.
- **Title** (500, 26px, 1.35): prose h2; home section heads at clamp(26px, 3vw, 32px); quiz head 24px.
- **Title Small** (500, 20px): prose h3; port heads on the home chart at 21px; step and callout titles at 15.5-17.5px.
- **Lead** (400, 19px, 1.75, ink-secondary): the one-line module summary.
- **Body** (400, 17px, 1.8): prose in a 70ch measure. The tall line-height is for Thai vowel marks above and below.
- **Label** (500, 13-14.5px): rail links, breadcrumbs, meta row, captions, part names.
- **Numeral** (Anuphan 500, tabular): module numbers, stop numbers, progress counts, table cells.
- **Code** (JetBrains Mono, 14px, 1.7; 12.5-13.5px in heads, file trees and output).

### Named Rules
**The Anuphan Numerals Rule.** Every number (module tile, stop number, progress "3/18", table data) is Anuphan with tabular figures. Mitr never sets digits on their own; mono never sets anything but code.

**The No Shouting Rule.** No uppercase, no tracked-out caps. Letter-spacing is only tightened on the two largest headings.

## Layout

A three-column docs shell at wide widths: a fixed 296px route rail on the left, a centred 70ch reading column, and a 220px sticky "On this page" TOC separated by a 64px gutter. Top bar is 60px, sticky, translucent paper with a blur, carrying the breadcrumb and theme toggle.

Pages pad 48px top, 40px sides, 96px bottom (28px/18px/72px on phones). Prose blocks are separated by 1.1em; h2 opens with 2.4em above, h3 with 1.9em. Components inside prose (code, figures, file trees) take 1.2-1.8em of vertical margin.

Responsive steps: below 1280px the TOC is dropped; below 1024px the rail becomes an off-canvas drawer with a scrim, opened from a menu button in the top bar; below 640px the breadcrumb gives way to a brand link, the pager stacks, explain rows stack, and wide diagrams scroll horizontally behind a right-edge fade mask with a swipe hint. Home is a 1120px max-width column: a 1.15fr / 0.85fr hero (stacking under 960px with art on top), a 1.5fr / 1fr project grid, and the full-scale course chart.

## Elevation & Depth

Mostly flat paper with tonal layering: sunk, page, rail, raised. Shadows are soft and ambient, navy-tinted in light mode and black in dark mode, and appear only where something is lifted by state.

### Shadow Vocabulary
- **Lift** (`--shadow-1`): active rail stop, hovered home chart row, theme knob.
- **Drawer** (`--shadow-2`): the open mobile rail.
- **Accent glow** (accent mixed 28-30% into transparent, 4-6px down, 14-16px blur): under the primary button and the module-number tile only.
- **Stop halo** (4-5px ring of accent or teal at about 22-25%): the current stop dot.

### Named Rules
**The Lifted By State Rule.** Cards and callouts rest flat with a hairline; shadow is reserved for active, hovered, or opened surfaces and the two primary blue objects.

## Shapes

Gently rounded throughout: 6px for small chips and file-tree rows, 10px for rows, links, choices and icon buttons, 16px for every container (callouts, code, figures, tables, recap, pager, completion bar, module tile). Buttons, the theme toggle and the "next" tag are full pills; stop dots, port marks and step counters are circles. Borders are 1px hairlines. Dashes carry meaning: dashed course lines, dashed step connectors, a dashed completion bar that turns solid when done, dashed output code blocks, dashed dividers between prerequisite items. The wavy contour (a 24 x 10 quadratic wave tile) is the only curved line ornament.

## Components

### Buttons
Friendly, confident pills.
- **Shape:** full pill, 42px tall (50px large on the home hero).
- **Primary:** harbour blue with white text, Anuphan 500 at 15.5px, soft blue glow beneath.
- **Hover / Focus:** primary deepens; press nudges down 1px; focus is a 2px harbour-blue outline offset 2px.
- **Ghost:** transparent with a hairline and secondary ink; hover raises to white paper with a blue-line border.
- **Icon button:** 38px square at 10px radius, hairline, raised paper.

### Callouts
- **Style:** tinted ground mixed from the semantic soft colour into raised paper, a full 1px hairline in the mixed hue, 16px radius, a 36px rounded icon tile (12px radius) with a Lucide icon in the hue.
- **Variants:** note (blue icon tile), tip (blue tint, the winking whale as its mark), warn (coral), win (teal).

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** raised paper; sunk paper for recap and quiz result.
- **Shadow Strategy:** none at rest (see Elevation).
- **Border:** 1px contour line; inner rows divided by the soft line.
- **Internal Padding:** 14-24px.

### Code Blocks
Light-mode blue-grey ground (dark mode near-black navy), 16px radius, a hairline title bar with the filename in mono and a ghost "copy" button; untitled blocks show a floating copy button on hover. Output blocks switch to sunk paper with dashed borders. Syntax colours come from tokens, so they follow the theme.

### Quiz
Numbered questions with the number in harbour-blue Mitr. Choices are 10px-radius raised rows with a letter tile; correct turns teal-tinted with a teal border, wrong turns coral-tinted, the rest dim to 60%. The block opens with a full-width wavy contour rule.

### Navigation
- **Rail:** brand (whale + Mitr name), voyage progress (tabular count, dashed track, teal fill), then parts labelled "ภาค N" in blue with the name in secondary ink, then the route stops. Inactive links in secondary ink; hover takes a pale blue wash; the active stop lifts onto white paper with Lift shadow and a solid blue dot with halo.
- **TOC:** 14px links on a hairline left rule; the active entry turns blue with a blue rule segment.
- **Pager:** two 16px-radius hairline cards, title in Mitr, nudging 2px toward their direction on hover.

### The Charted Route (signature)
A 2px dashed course line in the contour colour connects circular stop dots (14px in the rail, 16px on the home chart) with a blue-line ring. Completing a module fills its dot teal with a check and draws a solid teal segment downward from it (scaleY from top, 0.7s on the expo-out curve, 0.15s delay). The current stop takes a solid harbour-blue dot with a halo. On the home page the same route appears at full scale: blue anchor port marks per part, Mitr titles with tabular stop numbers, a pill "next" tag, and rows that lift on hover.

### Module Header
A 56px harbour-blue tile with the module number in Anuphan, beside the Mitr headline; then the lead, a meta row of Lucide icons with small text, and a hairline base with a 120px harbour-blue wavy contour sitting on it.

### Completion Bar
Dashed blue-line container inviting the reader to mark the stop done; on completion it goes solid teal-tinted and the check icon pops in.

## Do's and Don'ts

### Do:
- **Do** draw progress as the route: dashed course line, stop dots, teal fill and a teal segment drawn downward.
- **Do** separate major sections with the wavy contour rule (24 x 10 wave tile), in harbour blue under the module title and in blue-line across the quiz.
- **Do** set every numeral in Anuphan with tabular figures.
- **Do** give callouts a tinted ground plus a full hairline in the mixed hue, with the hue on the icon tile and title.
- **Do** source every colour, including diagram fills and syntax tokens, from the theme custom properties so light and dark stay in parity.
- **Do** use Lucide line icons at 15-18px, inheriting colour.
- **Do** keep body text at 17px / 1.8 in a 70ch column for Thai readability.

### Don't:
- **Don't** use a thick coloured side border on callouts or cards.
- **Don't** use teal for anything that is not completion or correctness.
- **Don't** use emoji or glyph icons; icons are Lucide SVG only.
- **Don't** set code-style mono anywhere but code, file trees and filenames.
- **Don't** add uppercase tracked labels or kicker lines above headings.
- **Don't** replace the route rail with a plain grey file-tree sidebar.
- **Don't** put hard offset shadows on anything; depth is soft and ambient.
