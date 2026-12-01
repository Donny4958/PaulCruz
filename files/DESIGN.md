---
name: paulcruz.net
description: Paúl Cruz Gómez's bilingual CV, set as an X12 EDI interchange printed on continuous-feed green-bar listing paper.
colors:
  paper: "#fbfbf6"
  band: "#e5efdd"
  rule: "#c3d6b8"
  perf: "#9fbf93"
  desk: "#cfd5c7"
  ink: "#1b2130"
  ink-2: "#4b5466"
  green: "#2f6b3c"
  green-deep: "#23512e"
  hi: "#ffe45c"
  hi-soft: "#fff4b0"
typography:
  display:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(3.1rem, 8.2vw, 6.25rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 122"
  headline:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(2.1rem, 4.6vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.65rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 106"
  lede:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.2rem, 1.9vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.38
  body:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: "24px"
  segment:
    fontFamily: "'Azeret Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace"
    fontSize: "0.92rem"
    fontWeight: 500
  label:
    fontFamily: "'Azeret Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace"
    fontSize: "0.78rem"
    fontWeight: 600
    letterSpacing: "0.06em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  content: "1120px"
  band: "72px"
  head: "56px"
  section: "clamp(3.5rem, 7vw, 5.5rem)"
  section-major: "clamp(4rem, 8vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 1.4rem"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.green-deep}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 1.4rem"
    height: "50px"
  button-secondary-hover:
    backgroundColor: "{colors.hi}"
    textColor: "{colors.ink}"
  lang-switch-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    size: "44px"
  lang-switch-hover:
    backgroundColor: "{colors.hi-soft}"
    textColor: "{colors.ink}"
  interchange-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1rem 0.75rem"
  tx-code:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.segment}"
    width: "3.4rem"
  stamp:
    textColor: "{colors.green-deep}"
    typography: "{typography.label}"
    padding: "0.3rem 0.6rem"
  text-link:
    textColor: "{colors.green-deep}"
    height: "44px"
  text-link-hover:
    backgroundColor: "{colors.hi-soft}"
---

# Design System: paulcruz.net

## Overview

**Creative North Star: "The Interchange That Translates Itself"**

The site is a single sheet of continuous-feed listing paper that a line printer has just run: a near-white sheet with pale green bands every half inch (72px), tractor-feed sprocket holes down the margins, dashed perforations tearing one section from the next, and everything struck in blue-black ribbon ink. On that sheet sits an X12 EDI interchange. Raw segments (ISA, N1, PER, 204, 214, 309, 997) are set in monospace, and each one is paired with its plain-language reading. The code/translation pair is the reusable signature: technical shorthand is never shown without its meaning beside it.

Density is that of a working document rather than a brochure. There are no cards floating on a canvas. Content sits directly on the paper and is divided by rules, dashed perforations and the double rule of a print header and trailer. Color is almost entirely ink on paper. One listing green marks codes and links, and one yellow highlighter ink marks what is lit, hovered or emphasized. Depth comes from paper stacking: the only shadows are the slight lift of a sheet laid on the page.

The same stylesheet prints the CV PDF. In print the paper furniture (bands, sprockets, interchange panel, lifecycle diagram, gallery, buttons) drops away, and what remains is a plain two-column Letter document in the same type pair.

**Key Characteristics:**
- Green-bar paper: 72px alternating bands, sprocket margins, dashed perforations between sections.
- Archivo, width-stretched for the name and headings and at normal width for prose, paired with Azeret Mono for codes, dates, labels and segments.
- Code and translation are always paired, and the highlighter links them.
- Square corners everywhere, with hard 1.5–3px ink borders. Nothing is rounded.
- One highlighter yellow and one listing green are the only accents on ink and paper.

## Colors

Ribbon ink on continuous-feed paper, with one green listing ink and one highlighter.

### Primary
- **Ribbon Ink** (ink): The blue-black of a printer ribbon. Used for all primary text, every structural border (buttons, interchange panel, lifecycle nodes, lang switch), the filled primary button, the active language, and the reversed code chips on transaction rows. Semi-transparent ink (`rgba(27, 33, 48, 0.78–0.95)`) is the lightbox and gallery "+N" overlay.

### Secondary
- **Listing Green** (green): The green of the listing's own column headers. Used for bullet markers, the status square, arc arrows, and `accent-color`.
- **Deep Listing Green** (green-deep): Green at text strength. Used for links (text links, stamps, segment IDs inside raw segments, lifecycle codes, trailer codes), the primary button's hover fill, and the global focus outline.

### Tertiary
- **Highlighter** (hi): The single yellow marker. It lights a segment and its translation together, fills `mark` as a hand-drawn stripe (12–92% of line height), underlines the big closing email, fills secondary-button hover, and is the text selection color.
- **Soft Highlighter** (hi-soft): A lighter pass of the same marker, used for low-stakes hovers (header nav links, lang-switch off state, text links, channel links).

### Neutral
- **Listing Paper** (paper): The sheet itself. Used for the page background, the fill of every bordered object, and reversed text.
- **Green Band** (band): The printed stripe of green-bar paper. Used for the repeating 72px band on the sheet and for even rows in the segment list.
- **Row Rule** (rule): Thin dashed and solid lines between rows (segments, transaction lists, skills, role items, the mobile nav divider).
- **Perforation** (perf): The dashed tear line between sections and alongside the sprocket margins.
- **Desk** (desk): The surface seen through the sprocket holes. Used only inside the sprocket-hole radial fills.
- **Faded Ink** (ink-2): Secondary text such as header meta, dates, org lines, translations at rest, captions and the trailer.

### Named Rules
**The Two Inks Rule.** Besides ribbon ink on paper, there are exactly two accents. Green means code or link. Yellow means lit, hovered or emphasized. Don't add a third hue, and don't swap the two roles.

**The Paper Is Material Rule.** Green, perforation and desk tones exist to draw the paper (bands, rules, holes, tears). They never fill a button, badge or panel as decoration.

## Typography

**Display Font:** Archivo (variable, weight 400–800, width 100–125%), with system-ui / Segoe UI as fallback
**Body Font:** Archivo at normal width
**Label/Mono Font:** Azeret Mono (400–600), with ui-monospace / Cascadia Mono / Consolas as fallback

**Character:** A grotesque from an industrial type specimen, pushed wide and heavy for the name so it reads like a stamped header, paired with a technical mono that sets every segment, date, code and header field. Both fonts are self-hosted from `fonts/`.

### Hierarchy
- **Display** (800, stretch 122%, clamp(3.1rem, 8.2vw, 6.25rem), line-height 0.9, -0.03em): The name in the first viewport, and the 404 headline.
- **Contact display** (800, stretch 112%, clamp(1.9rem, 9vw, 4.6rem), line-height 1.05, -0.03em): The closing email address, underlined in highlighter at 0.16em thickness.
- **Headline** (800, stretch 112%, clamp(2.1rem, 4.6vw, 3.4rem), line-height 1, -0.025em): Section headings.
- **Title** (700, stretch 106%, clamp(1.35rem, 2.2vw, 1.65rem), line-height 1.15): Role, education and lifecycle headings. The project title steps up to 800 / 110%.
- **Lede** (500, clamp(1.2rem, 1.9vw, 1.5rem), line-height 1.38, max 30ch): The one-line specialization under the name. Its larger relatives are claims (clamp 1.1–1.25rem, 1.5), the arc line (600, 1.45, max 48ch) and the closing lede (1.45, max 46ch).
- **Body** (400, 1.0625rem, 24px, max 60–64ch): Role and project prose. Strong text is set at 650.
- **Segment** (Azeret Mono 500, 0.92rem): Raw X12 segments. Segment IDs are in deep listing green at 600.
- **Label** (Azeret Mono 600, 0.75–0.85rem, 0.04–0.08em, uppercase): Print header, status line, interchange caption, stamps, skill-group and minor headings, and contact channels. Dates use the same face at 500 with tabular numbers and are not uppercase.

### Named Rules
**The Width Carries Rank Rule.** Hierarchy is carried by Archivo's width axis as much as by size. The name is set at 122%, section headings at 112%, titles at 106%, and prose at 100%. Don't substitute a different display face.

**The Mono Is Data Rule.** Azeret Mono sets only machine material: segments, codes, dates, header fields, stamps and channel labels. Prose, headings and buttons are always set in Archivo.

## Layout

The page is one sheet. On desktop (≥1180px) it is framed by 44px sprocket margins on both sides, with holes 13px wide every 48px behind a 2px dashed perforation. Below 1180px there is one 20px sprocket strip on the left (7px holes every 24px). The paper bands repeat every 72px down the whole sheet, independent of content.

Content is held to a 1120px column with a fluid gutter of clamp(20px, 4vw, 48px). The first viewport is a two-column grid (1.35fr / 1fr, gap clamp(2rem, 5vw, 4.5rem)): the name, role, lede, actions and status on the left, and the interchange panel on the right. Its height is min(100svh − header, 820px). Sections are separated by a 2px dashed perforation and padded clamp(3.5rem, 7vw, 5.5rem) top and bottom. The experience section gets the major rhythm, clamp(4rem, 8vw, 7rem) above and clamp(4.5rem, 9vw, 7.5rem) below. Role and education entries use an 11rem date column beside the body.

The print header is sticky, 56px tall, and ends in a 3px double ink rule. The page ends with a trailer that repeats the double rule, carrying the GE/IEA trailer segments beside their plain reading. Header meta reveals in stages: the full "ISA 000000001 · date · HOJA 1/1" at ≥1360px, only "HOJA 1/1" from 1100–1359px, and nothing below 1100px.

Responsive steps:
- **≤980px:** The hero stacks (interchange max 36rem), the project goes to one column, and the freight lifecycle drops to 2×2.
- **≤760px:** The header grows to 104px and wraps, and the section nav becomes a horizontally scrolling row under a thin rule. Date columns stack. Skills go to one column. The lifecycle goes to one column, with its chevrons turned downward. The gallery becomes a scroll-snap carousel at 86% width. A floating email button appears once the hero actions scroll away.
- **Print (Letter, 14mm × 15mm margins):** 9.5pt base with a 30pt name. Bands, sprockets, the header, the interchange, the lifecycle, the gallery, the actions and the closing block are removed. Transaction lists flow in two columns, and section dividers become 1px #999 rules.

## Elevation & Depth

The system is flat paper. Depth comes from stacked sheets and ink borders, not from light. Shadows are allowed only as the soft lift of a sheet or slip lying on the page, and they always fall downward in ink color. Overlays (lightbox, gallery "+N") darken with semi-transparent ink rather than blurring.

### Shadow Vocabulary
- **Paper lift** (`box-shadow: 0 14px 24px -18px rgba(27, 33, 48, 0.45)`): The interchange panel, a printed slip laid on the sheet.
- **Floating slip** (`box-shadow: 0 10px 22px -8px rgba(27, 33, 48, 0.55)`): The mobile floating email button only.

### Named Rules
**The Paper Lift Rule.** A shadow is allowed only when it reads as paper resting on paper: negative spread, downward offset, ink-tinted. No glows, no colored shadows, and no hard offset blocks.

## Shapes

Every corner is square (0px radius). Form is drawn with ink strokes of a small fixed set of weights: 3px double for the header and trailer, 2px solid for buttons, the interchange panel, lifecycle nodes and skill-group heads, 1.5px for the lang switch, gallery shots and quiet stamps, 2px dashed perforation between sections, and 1px dashed row rules. Solid strokes mean firm, printed structure. Dashed strokes mean a tear line, a row, or a customs (CBP) branch: the customs lifecycle nodes are dashed where freight nodes are solid. Small square markers (9–10px) replace round bullets. Rubber stamps are the one tilted form, rotated −2.5°.

## Components

### Buttons
Heavy and printed, like keys on a terminal form.
- **Shape:** Square corners, 2px ink border, 50px minimum height, 0 1.4rem padding, Archivo 650 at 1rem.
- **Primary:** Solid ink with paper text. Hover fills deep listing green, border included.
- **Secondary:** Paper fill with ink text and border. Hover fills with highlighter.
- **States:** 0.15s ease color transitions. Press drops 1px. Focus is the global 3px deep-green outline at a 3px offset.
- **Floating email (mobile only):** A 52px ink slip anchored bottom-right that rises 16px into view when the hero actions leave the screen, with the floating-slip shadow.

### Interchange panel (signature)
A printed slip holding raw segments beside their translation.
- A 2px ink frame on paper with paper lift. It has a mono uppercase caption bar with a 2px ink rule underneath.
- Each segment row shows the raw segment (mono, IDs in deep green) above its translation in faded ink. Even rows sit on the green band, and rows are divided by 1px dashed rules.
- **Hover / focus / tap (`.is-lit`):** Highlighter sweeps across the raw segment and its translation together (background-size 0 → 100%, 0.35s cubic-bezier(0.16, 1, 0.3, 1)), and the translation darkens to full ink. Rows are keyboard-focusable, and the focus outline is inset −3px.
- **Load motion:** One highlighter pass per row on load, staggered 0.12s from 0.2s, fading out over 0.9s using a multiply blend. It is disabled under reduced motion.
- The 404 page reuses the panel as a 997 acknowledgment (AK2/AK5).

### Transaction rows
A list of implemented transaction sets. Each row shows a reversed ink code chip (3.4rem column, mono 600, centered) beside its plain name, divided by dashed rules. The same reversed chip marks the 997 note under the lifecycle.

### Lifecycle diagram
Square ink-framed nodes on paper, each with a large deep-green mono code (clamp 1.5–2rem) above a plain label. Nodes are joined by ink chevrons drawn from two border strokes. Freight nodes use solid borders and the customs branch uses dashed ones. Chevrons rotate downward when the diagram stacks.

### Stamps
Customs-stamp labels: mono 600 at 0.75rem, 0.08em tracking, uppercase, in deep green with a 2px currentColor border, rotated −2.5°. The quiet variant is faded ink with a 1.5px border and no rotation. Stamps print flat.

### Navigation
- **Print header:** Sticky paper strip with a 3px double ink rule. It holds the site ID (mono 600), progressive meta fields, section links (mono 0.78rem uppercase, faded ink, 44px targets, soft-highlighter hover to full ink), and the ES/EN switch.
- **Language switch:** Two 44×44 mono buttons in a 1.5px ink frame. The active language is filled with ink; the inactive one takes a soft-highlighter hover.
- **Mobile:** The nav wraps to a second, horizontally scrolling row with a hidden scrollbar.

### Links
- **Text link:** Deep green at 650, with a 2px underline offset 0.25em and a 44px target. Hover gets a soft-highlighter wash.
- **Contact channels:** Mono uppercase at 0.85rem with an underline offset 0.3em, and a soft-highlighter hover.
- **Closing email:** The contact display style, with a highlighter underline. Hover floods the full highlighter.

### Gallery & lightbox
Screenshots sit in square 1.5px ink frames (16:10, cropped from the top). Hover scales the image to 1.03. The lightbox is a full-screen ink overlay at 0.95 with a 2px paper-framed image, a mono caption, and 48px square outlined paper buttons with inline SVG icons that invert on hover. The focus outline turns highlighter on the dark ground.

## Do's and Don'ts

### Do:
- **Do** pair every code, segment or acronym with its plain-language reading, and link the two with the highlighter.
- **Do** draw structure with ink strokes from the fixed set (3px double, 2px solid, 1.5px, 2px dashed perforation, 1px dashed rule) at 0px radius.
- **Do** use hard-stop gradients only to draw paper material: the 72px band repeat, sprocket-hole radials, and the highlighter stripe on `mark` and lit segments.
- **Do** keep every interactive target at 44px or larger and keep the 3px deep-green focus outline at a 3px offset.
- **Do** tie any new motion to the printhead ease (cubic-bezier(0.16, 1, 0.3, 1)) and switch it off under `prefers-reduced-motion`.
- **Do** make every new section print cleanly: check `@media print` and hide paper furniture there.

### Don't:
- **Don't** round corners, and don't put content in floating cards with shadows. Content sits on the sheet.
- **Don't** use smooth color-to-color gradients, glows, or colored shadows. The only shadows are the paper lift and the floating slip.
- **Don't** use a third accent hue, and don't use green or yellow as decorative fills.
- **Don't** set prose or headings in Azeret Mono, and don't set codes or dates in Archivo.
- **Don't** switch to a dark theme or a neon-terminal treatment. The world is daylight paper and ribbon ink.
