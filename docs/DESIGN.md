---
name: QSP Quantum Institute Portal
description: Institute landing on white ground; HIOXX opens in an iframe.
colors:
  paper: "#ffffff"
  plate: "#ffffff"
  ink: "#182038"
  dark: "#0a0e1a"
  gold: "#d4b924"
  gold-300: "#b08010"
  red: "#e02020"
  green: "#009040"
typography:
  display:
    fontFamily: "Bebas, Impact, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  headline:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
  title:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  plate: "1.5rem"
  control: "0.75rem"
  cta: "999px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  6: "24px"
  8: "32px"
  12: "48px"
  16: "64px"
  24: "96px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cta}"
    padding: "0 2rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.gold-300}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cta}"
    padding: "0 2rem"
    height: "3rem"
  featured-plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    padding: "2.5rem 2rem"
  nav-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "4rem"
  skip-link-focus:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "0.75rem 1rem"
    height: "3rem"
---

# Design System: QSP Quantum Institute Portal

## Overview

**Creative North Star: "The Coaching Desk"**

This portal is daylight stationery, not a night institute. The visitor scene is a coaching desk: white paper, ink writing, and the real QSP color lockup sitting on the sheet as an object. Gold is scarce metal on that paper — the `Abrir HIOXX` capsule, 1px hairlines, a focus ring — not a sky, not a wash, and not a second fill on every surface.

Identity lives in structure. The color PNG is the H1. Desktop hero splits: lockup left, offer and capsule CTA right, vertically centered to the mark. Cálculo Pitagórico is the only live module, so it gets a round **white** plate; Estudio Cuántico and Hebreo y Caldeo recede as quiet forthcoming rows. Nested plates are white with a gold hairline, never gold-filled, never glass, and never a 135° white–gold–blue gradient.

This file records the **shipped paper UI** on `main` (paper-layout, less-gold, then white ground). Dark-institute Wave 1 chrome (white Q on ink, gold Inicio pill, full-dark shell) is anti-reference. Cream `#f2efe6` page fills are also anti-reference. Cormorant Garamond and DM Sans are not current faces.

**Key Characteristics:**

- Page, header, and iframe shell sit on white; nested plates sit on white; type and the chrome word `QSP` sit in ink.
- Gold is scarce metal: primary capsule fill, 1px `gold/20` hairlines, 2px gold focus. Not plate fills, not 16px gold text, not a 2px Inicio bar.
- The color lockup (`qsp-color.png`) is the hero object. White shows through the flower-of-life. Do not restype “QSP Quantum Institute” at hero scale.
- Split hero on desktop; lockup → offer → CTA on small screens. Not a centered void.
- Pitagórico is a featured `--radius-plate` well. Other cálculos are muted rows, not a three-card grid.
- Bebas for short caps (chrome `QSP`, section kickers). Source Sans 3 for UI and body (400 / 500 / 600).
- Radius comes from the Q torus: plate 1.5rem, control 0.75rem, CTA pill. Not 4px SaaS corners.

## Colors

Restrained: neutrals are white and ink. One metal accent. Red and green belong to the mark.

### Primary

- **Lockup Gold** (`#d4b924`): Scarce metal. Fills only `Abrir HIOXX`, paints 1px hairlines at `gold/20`, and draws the 2px offset focus ring. Hover on the capsule darkens to bronze (`#b08010`). Never a plate fill, never body text at 16px on white.

### Neutral

- **Page White** (`#ffffff`, token `paper`): Page ground, header bar, skip-link fill, `/hioxx` loader, iframe element. The lockup is transparent; this white is what shows through the geometry. Do not fill these surfaces with cream `#f2efe6` or gold tints.
- **Plate White** (`#ffffff`): Nested wells — the featured Pitagórico plate. Same white as the page; a 1px gold hairline and `--radius-plate` distinguish the well. Reading on the plate is ink.
- **Ink** (`#182038`): Body, offer line, chrome word `QSP`, Inicio, plate titles, CTA label. The reading color.
- **Ink-adjacent Dark** (`#0a0e1a`): Sampled from the lockup. Not a page fill. Keep it in the token file as a neighbor of ink; do not resurrect the full-dark shell.

### Mark-only

- **Lockup Red** (`#e02020`): The red bar in the PNG. In UI it is only 2px punctuation on the left of a Bebas kicker (`El instituto`, `Cálculos`). Not a section fill.
- **Lockup Green** (`#009040`): Outer ring of the mark. Not UI chrome.

**The Paper Ground Rule.** White is the page. Ink is the type. Inverting that pairing (ink field, white Q, gold wash) is the discarded institute shell. Cream or yellow page fills are also discarded.

**The Gold-as-Metal Rule.** Gold fills the primary capsule or draws a 1px hairline or focus ring. It does not fill plates, color 16px nav, or color body text on white (that pairing is ~2:1). Ink on gold is the readable metal stack; tests require ≥4.5:1.

## Typography

**Display Font:** Bebas Regular (self-hosted, Dharma Type), fallback Impact, sans-serif
**Body Font:** Source Sans 3 (Google, 400 / 500 / 600), fallback ui-sans-serif, system-ui, sans-serif

**Character:** Bebas is condensed caps for short branded strings. Source Sans 3 is the workhorse: offer, paragraphs, buttons, rows. The pairing is institute stationery, not a serif-editorial poster and not a SaaS UI kit.

### Hierarchy

- **Display** (Bebas 400, 1.75rem / 2.25rem at `md`, line-height 1, tracking 0.04em): Visible section kickers `El instituto` and `Cálculos`. Chrome companion `QSP` is the same face at 1.5rem / 1.75rem at `md`. Caps, tight, short strings only.
- **Headline** (Source Sans 3 600, 1.25rem / 1.5rem at `md`, leading-snug): Featured plate title (`Cálculo Pitagórico`).
- **Title** (Source Sans 3 400, 1.125rem / 1.25rem at `md`, leading-relaxed): Hero offer line. Max measure ~40rem.
- **Body** (Source Sans 3 400, 1rem / 1.125rem at `md`, leading-relaxed): About paragraphs. Same measure ~40rem.
- **Label** (Source Sans 3 500, 1rem): Nav `Inicio`. Status lines (`disponible`, `próximamente`) drop to 0.875rem, medium, wide tracking, ink at 80%. CTA label is 1rem / 600.

Hero identity is **not typeset**. The H1 is the color lockup image (max-width 20rem, 28rem at `md`). There is no second H1 of “QSP Quantum Institute” in Source Sans or Bebas.

**The Lockup-as-Object Rule.** The color PNG is the name. Do not restype the institute at hero scale.

**The Short-Bebas Rule.** Bebas is for kickers, chrome `QSP`, and other short caps. Never a wrapping paragraph.

## Layout

Content hangs from a 4-unit rhythm: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96. Tight inside a cluster (8–12). Generous between sections (64–96). More space above a heading than below it. Not one 24px everywhere.

Page inset is 24px on small screens and 48px from `md`. Header is fixed, 4rem, with a matching spacer so the skip target `#contenido` starts below the bar. Landing prose measures ~40rem (`AboutSection`). Hero and Cálculos may span ~72rem.

Desktop hero is a two-column grid: lockup column capped at 28rem, offer column `1fr`, `items-center`, gap 2.5rem / 4rem at `md`, vertical padding 4rem / 6rem at `md`. Small screens stack lockup, then offer, then CTA (`mt-10` on the capsule).

Cálculos: featured plate first, then a list of forthcoming rows (`mt-8`). About and Cálculos are separated from the hero by a gold/20 hairline. About uses `pt-24` with `mb-6` under the kicker; Cálculos uses `pt-24` / `pb-24` with `mb-10` under the kicker.

`/hioxx` keeps the same paper header. The iframe shell is `height: calc(100dvh - 4rem)` and `bg-paper`. The loader stays paper until `HIOXX_IFRAME_READY`. Direct load of `/hioxx` must remain HTTP 200.

At ~390px the chrome torus is 32px (`h-8`) so lockup and `Inicio` do not overlap; from `md` it is 40px.

**The Split-Not-Void Rule.** Desktop hero is lockup then offer, vertically centered. A centered stack on an empty field — dark or paper — is the layout Santiago rejected.

**The Unequal Cálculos Rule.** Pitagórico is the featured plate. Forthcoming types are compact muted rows. Never three equal cards.

## Elevation & Depth

Flat paper. Depth is a white plate, a hairline, and a radius — not a drop shadow and not glass.

The featured plate fills white (`#ffffff`) and uses `1px` gold at 20% (`border-gold/20`). The header and section rules use the same 1px gold/20 hairline. Forthcoming rows use `1px` ink at 10%. Kickers add a 2px red rule on the left. Hover on the featured plate raises the hairline from gold/20 to solid gold — a metal edge, not a lift and not a gold fill.

The skip-link, when focused, uses a gold 2px ring with a paper spacer (`box-shadow: 0 0 0 2px paper, 0 0 0 4px gold`) plus a matching outline. That is a focus state, not elevation.

No `backdrop-blur`. No `bg-white/60`. No `linear-gradient(135deg, …)`.

**The White-Plate Rule.** Nested wells are white plus a 1px gold hairline and `--radius-plate`. The page is the same white. Do not fill those wells with gold, do not use cream or yellow fills, do not use `bg-white/60 backdrop-blur` glass, and do not restore a sky wash.

## Shapes

Corners come from the Q torus, not from Tailwind `rounded-md`.

- **Plate** (1.5rem / 24px): Featured calculation well. Also the token for hero-scale rounded objects and, in HIOXX, results panels — unused as a hero well on this landing because the lockup is the object.
- **Control** (0.75rem / 12px): Token for inputs and compact rows. Defined in `:root` and Tailwind; the portal landing has no form controls yet.
- **CTA** (999px): Primary actions only (`Abrir HIOXX`). Do not pill `Inicio` or forthcoming rows.

Hairlines are 1px. The red kicker rule is 2px, not a thick brand stripe. The current nav item is a 1px gold hairline, flush to the 4rem bar — not a 2px gold bar and not a gold chip.

Favicon is the color Q torus on transparent ground, not a gold square, not `vite.svg`, not `qsp-white`.

**The Torus Radius Rule.** If a surface is a featured well, it is `--radius-plate`. If it is the primary action, it is `--radius-cta`. Everything else stays sharp or uses the control token — never 4px “SaaS card” corners, never a pill on every nav item.

## Components

### Buttons

- **Shape:** Capsule (`999px`). Minimum height 3rem. Horizontal padding 2rem.
- **Primary:** Gold fill, ink label, Source Sans 3 16px / 600. Used for `Abrir HIOXX` → `/hioxx`.
- **Hover:** Fill bronze (`gold-300`). Color transition only; no translate, no shadow.
- **Focus:** Gold 2px outline, 2px offset.
- **Ghost / secondary:** Not shipped on this landing. `Inicio` is a text link with an underline, not a second button.

### Cards / Containers

- **Featured plate:** `--radius-plate`, white fill, 1px gold/20, padding 2.5rem 2rem, ink type. Whole plate is a link. Title is headline; status is 14px ink/80. Hover: hairline gold. Focus: gold 2px offset ring.
- **Forthcoming row:** No radius, no fill. 1px ink/10 bottom rule, vertical padding 0.75rem. Title 16px / 18px at `md`, medium; status 14px. Not a link.
- **About / Cálculos sections:** No card chrome. Gold/20 top rule on the section. Inner measure as in Layout.

### Navigation

Paper bar, 4rem, 1px gold/20 on the bottom, `z-50`. Inner row is `max-w-[72rem]`, inset 24px / 48px at `md`, `justify-between`.

Brand link is the compact **color** Q torus crop (32px, 40px at `md`) plus Bebas `QSP` in **ink**. Accessible name: “QSP Quantum Institute”. Not `qsp-white`, not gold DM Sans, not a typeset wordmark.

Only item: **Inicio**. Ink, 16px / 500. Current route: 1px gold hairline. Hover on other states: 1px gold hairline. Not a 2px gold bar and not a gold pill. HIOXX is not a nav mark.

Focus on brand and Inicio: gold 2px outline, 2px offset.

Skip link sits in the header, visually hidden until focused. Then: `position: fixed; top: 4.5rem; left: 0.75rem; z-index: 70` — below the bar so it never covers the lockup. Paper fill, ink text, 1px gold border, gold 2px offset ring, padding 0.75rem 1rem, min-height 3rem. Copy: `Saltar al contenido` → `#contenido`.

### QSP Lockup

Master mark: `src/assets/logos/qsp-color.png` (metal-gold / navy Q torus, flower-of-life, green ring, red bar, Bebas `QSP | QUANTUM INSTITUTE`). Transparent ground.

- **Hero:** The PNG is the H1. `max-w-[20rem]` / `md:max-w-[28rem]`, `h-auto w-full`, alt “QSP Quantum Institute”.
- **Chrome:** CSS crop of the torus (`1108×1158` source, crop `135,0 875×874`) in a 32px / 40px window, then Bebas `QSP` in ink. `qsp-white.png` remains on disk and is unused on paper.

### Iframe shell

`/hioxx` is Operate density inside a child document. This app only paints the parent: paper field, paper loader (`Cargando HIOXX...` in ink/80), paper iframe element, paper error state (message in red, URL in 14px ink/80). JWT `postMessage` handshake is product behavior, not a visual token. Do not put a second house mark inside the frame; the parent already carries QSP.

## Do's and Don'ts

### Do:

- **Do** keep white as the page, header, loader, and iframe ground.
- **Do** use the color lockup as the hero object and a torus crop + ink Bebas `QSP` in chrome.
- **Do** split the desktop hero (lockup left, offer + capsule right) and stack lockup → offer → CTA on small screens.
- **Do** feature Pitagórico as a white `--radius-plate` well with a 1px gold hairline; keep other cálculos as muted forthcoming rows.
- **Do** set kickers in Bebas with a 2px red rule on the left.
- **Do** put ink labels on the gold `Abrir HIOXX` capsule; use gold only for that fill, 1px hairlines, and focus — not for plate fills or 16px text on white.
- **Do** keep Source Sans 3 + self-hosted Bebas. Keep Inicio-only nav and skip-link geometry (`top: 4.5rem`).

### Don't:

- **Don't** ship a full-dark institute shell, `qsp-white` on paper, or the color lockup composited on ink as a “brand fix.”
- **Don't** use Cormorant Garamond, DM Sans, Inter, Plus Jakarta, Outfit, Space Grotesk, or Instrument Sans.
- **Don't** restore `lightBlue` as a brand wash or `linear-gradient(135deg, white, gold, lightBlue)`.
- **Don't** center an empty hero with a typeset institute name.
- **Don't** lay out three equal calculation cards or a gold **Inicio** pill.
- **Don't** put HIOXX as a peer house mark in the nav or invent an HIOXX logotype.
- **Don't** fill the page, header, iframe, or plates with cream `#f2efe6` or gold tints. Don't use glass (`bg-white/60 backdrop-blur`), particles, Renderforest Q video, or 4px SaaS-card corners.
- **Don't** add founder portraits, fake contact, or invented HIOXX results as marketing.
