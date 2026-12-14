---
name: Byron Armijos · enbyronment.dev
description: A technical datasheet for one engineer. What he does, for whom, how long, and how to reach him.
colors:
  signal-orange: "#fc6500"
  sheet: "#fcfcfb"
  ink: "#141414"
  ink-2: "#57544f"
  hairline: "#e3e0da"
typography:
  display-xl:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(44px, 5.4vw, 76px)"
    fontWeight: 850
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 115"
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(36px, 4vw, 56px)"
    fontWeight: 850
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 115"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(30px, 3.6vw, 46px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(20px, 1.9vw, 24px)"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 108"
  lead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(17px, 1.35vw, 19px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 100"
  value:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "15.5px"
    fontWeight: 600
    lineHeight: 1.6
    fontFeature: "'tnum' 1"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'tnum' 1"
  control:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 650
    lineHeight: 1.2
rounded:
  none: "0px"
spacing:
  row: "11px"
  label-w: "150px"
  xs: "12px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "44px"
  2xl: "48px"
  gutter: "clamp(20px, 4.5vw, 48px)"
  section: "clamp(72px, 10vw, 128px)"
  header: "64px"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "50px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  button-small:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  spec-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.value}"
    padding: "11px 0"
  step-number:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "36px"
  row-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "32px"
  row-toggle-open:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ink}"
---

# Design System: Byron Armijos · enbyronment.dev

## Overview

**Creative North Star: "Ficha técnica"**

The site reads as a product datasheet where the product is one engineer. A near-white sheet, black ink, hairline rules and one signal orange. Every block is either a heading, a run of plain text, or a table of label/value pairs. The first screen answers who he is, what he solves and how to reach him, and the rest of the page is further sections of the same sheet: services that open in place, three projects, a career table, three numbered steps, and contact.

Density is that of a well-set spec sheet: generous section spacing between sections, tight 11px rows inside tables. Ornament comes only from rules and the orange marks. The owner's cover photo sits on the same white as the sheet, with no frame. The world turns down the portfolio template (blob behind a cut-out, skill chips, testimonial counters, a marquee of skills) and the dark terminal. There are no cards, no shadows, no gradients and no rounded corners.

The site is light only. The theme toggle was removed because the cover photo has a white ground, and a dark sheet would put a white rectangle on it.

**Key Characteristics:**
- One sheet color, one ink, one secondary ink, one hairline, one accent.
- One family, Archivo variable: wide and heavy for headings, normal width for text, tabular figures throughout.
- Tables open with a 1.5px ink rule and divide rows with 1px hairlines.
- Square corners everywhere; flat, with no elevation.
- Orange is a fill or a mark, never a text color.

## Colors

A white sheet, black ink, and one orange taken from the cover photo.

### Primary
- **Signal Orange** (#fc6500): sampled from the orange doodles in the owner's cover photo, so the page and the photo share one color. It is used only as a fill or mark: the primary button, the numbered step squares, the open service toggle, the square bullets in the "includes" lists, the underline color for links and active language, and the text selection. Text on it is always ink.

### Neutral
- **Sheet** (#fcfcfb): the page ground, the sticky header and the button hover text. Warm-neutral, just off white.
- **Ink** (#141414): headings, values, body text, the 1.5px rules that open each table, button borders, focus outlines.
- **Ink 2** (#57544f): labels (dt), leads, section intros, meta lines, nav links at rest, footer.
- **Hairline** (#e3e0da): 1px dividers between rows, under the header and between sections.

### Named Rules
**The Fill-Not-Text Rule.** Signal Orange never sets text on the sheet. It fills a shape (button, square, toggle, bullet) or colors a line (underline, selection), and anything written on it is Ink.

**The One Signal Rule.** There is exactly one accent. Status, emphasis and hierarchy come from ink weight and rules, not from extra hues.

## Typography

**Display Font:** Archivo variable (with Helvetica Neue, Arial, sans-serif), self-hosted at `public/fonts/archivo-var-latin.woff2`, weight 100–900, width 62–125%.
**Body Font:** the same Archivo file at 100% width.

**Character:** one grotesk used at two widths. Headings are pushed wide (108–118%) and heavy (750–850) with tight negative tracking; text stays at normal width and regular weight so it reads plainly. Tabular figures are on for the whole page, so years and periods line up in the tables.

### Hierarchy
- **Display XL** (850, clamp(44px, 5.4vw, 76px), 1, width 115%): the contact title. The project page h1 uses the same voice at clamp(42px, 6.4vw, 84px), width 116%.
- **Display** (850, clamp(36px, 4vw, 56px), 1.02, width 115%, max 14ch): the hero headline. A greeting line sits inside the h1 above it at clamp(19px, 1.7vw, 23px), weight 500, normal width, Ink 2.
- **Headline** (800, clamp(30px, 3.6vw, 46px), 1.1, width 112%): section h2.
- **Title** (750–800, 20–28px, 1.15–1.2, width 108–112%): service names, project titles in the list, step titles (21px), project page section heads (23px).
- **Lead** (400, clamp(17px, 1.35vw, 19px), Ink 2, max 52ch): the hero lead; project and contact leads run slightly larger (18–21px).
- **Body** (400, 17px, 1.6; 16.5px under 640px): running text. Long-form project text uses 17.5px at 1.7, max 58–60ch.
- **Value** (600, 15.5px): the value side of a spec row.
- **Label** (400, 14.5px, Ink 2): the label side of a spec row, table captions, meta lines. Sentence case, never uppercase.
- **Control** (650, 16px; 14.5px small): buttons, text links, nav at 15px/550.

### Named Rules
**The Wide Head, Plain Text Rule.** Width is the heading signal. Headings run at 108% or wider and 750 or heavier; text stays at 100% width. Never set running text wide, and never set a heading at normal width.

**The Sentence-Case Label Rule.** Table labels and captions are small, regular weight and Ink 2, in sentence case. No uppercase, letter-spaced labels.

## Layout

A single 1200px column (`max-width: 1200px`) with a fluid gutter (clamp(20px, 4.5vw, 48px)). Sections are separated by a 1px hairline and padded by clamp(72px, 10vw, 128px). The header is sticky at 64px; section anchors offset by that height.

- **Hero:** a flexible text column beside a photo column sized by the photo (1fr / auto, gap clamp(32px, 4vw, 56px)), filling the viewport under the header. Left: greeting, headline, lead, two buttons, then the spec table. Right: the cover photo, vertically centered, its height clamp(480px, 100svh minus header minus 48px, 720px).
- **Section head:** headline on the left, a short intro paragraph on the right aligned to the bottom (two equal columns, 44px below).
- **Tables and rows:** every label/value table (hero facts, project header, contact list, career, project architecture) shares one label column width, 150px, dropping to 112px at 640px and below.
- **Service rows:** name / promise / toggle on a 1fr / 1.25fr / 32px grid; the opened body uses the same first two columns.
- **Project rows:** title and meta over 0.9fr, summary 1.5fr, a "read" link at the end.
- **Steps:** three equal columns.
- **Breakpoints:** at 1100px the contact block stacks (title and button above the contact table). At 960px the nav moves into a drawer, the hero stacks as text, photo, spec table, and all two-column grids collapse to one. At 640px buttons in the hero go full width, the header CTA hides, and service and project rows stack.

Spacing rhythm is 12 / 16 / 24 / 32 / 44 / 48px inside sections; rows inside tables pad 11px top and bottom, service rows 26px, project rows 30px.

## Elevation & Depth

Flat. There are no shadows anywhere, including the sticky header, which separates from content with a 1px hairline and a solid sheet background. Depth is conveyed only by rule weight: a 1.5px ink rule opens a group, 1px hairlines divide inside it.

The cover photo is blended into the sheet rather than lifted off it: its backdrop is levelled to pure white and it is set with `mix-blend-mode: multiply`, so the white ground disappears into the page. No mask, no frame.

### Named Rules
**The Flat Sheet Rule.** Nothing floats. No box-shadow, no blur, no raised cards. If something needs separating, draw a rule.

**The Same White Rule.** Imagery sits on the sheet unframed: its backdrop is levelled to pure white and multiplied into the page. No border, no mask, no tinted panel behind it.

## Shapes

Every corner is square (0 radius): buttons, toggles, step squares, bullets. Lines carry the structure:

- **Heavy top rule** (1.5px Ink): opens a spec table, the service list, the project list, the career tables, each step, the project blockquote and the "next project" link.
- **Hairline** (1px #e3e0da): between rows, under the header, between sections.
- **Outline** (1.5px Ink): secondary buttons, the menu button and the service toggle.
- **Square marks**: 7px orange squares as list bullets, 36px orange squares for step numbers.

Icons are inline SVG at 20px, 1.7px stroke, round caps, no fill. The service toggle is a plus/minus drawn with square caps.

## Components

### Buttons
Rectangular and plain; the orange one is the action.
- **Shape:** square corners (0), 50px minimum height, 22px side padding, 10px gap to a 20px icon.
- **Primary:** Signal Orange fill and border, Ink text, weight 650. Used for "write on WhatsApp", in the hero and in contact.
- **Secondary:** transparent with a 1.5px Ink border and Ink text. Used for "download CV" and the header CTA.
- **Hover:** both fill with Ink and switch text to the sheet; the transition is 0.18s ease-out on background, color and border.
- **Focus:** a 2px Ink outline at 3px offset.
- **Small:** 40px high, 16px padding, 14.5px text (header CTA).

### Text links
Ink text, weight 650, underlined in Signal Orange at 2px; a trailing arrow icon slides 3–4px right on hover (0.2s ease-out). Links inside spec values use the same orange underline.

### Spec table (signature)
The datasheet itself: a `dl` that opens with a 1.5px Ink rule, each row a two-column grid of label (14.5px, Ink 2) and value (15.5px, 600, Ink), 11px vertical padding, divided by hairlines. It appears as the hero facts, the project page header, the contact list, the career table and the project architecture table (career rows use regular-weight values with the company in 650). All share one label column width (150px; 112px at 640px and below).

### Service rows (signature)
Native `details`/`summary` rows that open in place like sections of a datasheet. Closed: service name (title), one-line promise (Ink 2), a 32px outlined plus toggle. Hover fills the toggle with Ink. Open: the toggle turns into an orange square with a minus, and the body shows problem / for whom / timeline as stacked label-value facts beside an "includes" list with orange square bullets and an orange-underlined link. The first row is open on load. The rows are deliberately unnumbered: services are not a sequence.

### Project rows
Each row is one link: title (wide, 800), meta line (client and year, Ink 2), summary, and a "read the project" link with an arrow. Hover underlines the title in Signal Orange (3px, 6px offset) and slides the arrow.

### Steps
A three-column ordered list. Each step opens with a 1.5px Ink rule, then a 36px orange square holding the number in Ink at 800, a title and a short Ink 2 description (max 34ch). This is the only numbered list on the site, because the order matters.

### Navigation
Sticky header on the sheet with a hairline under it: wordmark (18px, 800, width 112%) on the left, section links (15px, 550, Ink 2) on the right, then an ES/EN switch and the small secondary CTA. Link hover and the active language turn Ink with a 2px orange underline. Under 960px the links move into a drawer opened by an outlined "Menu" button; drawer links are 17px Ink rows divided by hairlines.

### Footer
A single hairline-topped line at 14.5px Ink 2: the copyright and a short note. No links; contact lives in the contact section.

## Do's and Don'ts

### Do:
- **Do** use Signal Orange (#fc6500) only as a fill or a line, with Ink text on it.
- **Do** open every table or list group with a 1.5px Ink rule and divide its rows with 1px hairlines (#e3e0da).
- **Do** present facts as label/value spec rows rather than prose or chips.
- **Do** set headings in Archivo at 108–118% width and 750–850 weight, and text at 100% width.
- **Do** keep every corner square and every surface flat.
- **Do** number a list only when it is a sequence, like the three-step process.
- **Do** level a photo's backdrop to pure white and multiply it onto the sheet.
- **Do** honor reduced motion: smooth scrolling turns off, and motion is limited to 0.18–0.2s color changes and small arrow slides.

### Don't:
- **Don't** set text in Signal Orange on the sheet; it fails contrast and breaks the Fill-Not-Text Rule.
- **Don't** add a dark theme or a theme toggle; the cover photo has a white ground and the site is light only.
- **Don't** add shadows, cards, gradients or rounded corners.
- **Don't** number the service rows or other unordered sets.
- **Don't** introduce a second typeface or a second accent color.
- **Don't** use the portfolio template devices this world was built against: a blob behind a cut-out, skill chips, testimonial counters, a marquee of skills, or a dark terminal.
- **Don't** add uppercase letter-spaced labels or eyebrows above headings.
