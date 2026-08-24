---
name: TechPad
description: Precision Parts Counter, a product-first retail system for PC peripherals.
colors:
  cobalt-field: "#1e40af"
  cobalt-action: "#2563eb"
  cobalt-focus: "#3b82f6"
  cobalt-soft: "#dbeafe"
  logo-cyan: "#16acff"
  signal-orange: "#c2410c"
  canvas: "#f8fafc"
  panel: "#f1f5f9"
  border: "#e2e8f0"
  muted: "#475569"
  ink: "#0f172a"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Segoe UI Variable, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 8.4vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Segoe UI Variable, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 4vw, 3rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Segoe UI Variable, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Segoe UI Variable, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "normal"
  label:
    fontFamily: "Segoe UI Variable, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "normal"
rounded:
  control: "8px"
  panel: "12px"
  card: "16px"
  stage: "28px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "64px"
  section-large: "96px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-action}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-field}"
    textColor: "{colors.white}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.cobalt-action}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  input-search:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "12px 16px"
    height: "48px"
  product-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px"
  site-header:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    height: "72px"
---

# Design System: TechPad

## Overview

**Creative North Star: "Precision Parts Counter"**

TechPad combines the confidence of premium component packaging with the usefulness of a well-run specialist retail counter. Live product imagery, category labels, prices, and actions feel like tangible merchandise on crisp cobalt brand fields and cool slate work surfaces.

The system is energetic without gaming-neon theater. It uses decisive scale changes, asymmetric product staging, factual retail copy, and measured density instead of decorative dashboards or invented social proof.

**Key Characteristics:**

- Real catalog content leads every shopping surface.
- Cobalt establishes brand ownership; logo cyan is a restrained identity highlight.
- Orange is reserved for low-stock and meaningful retail signals.
- Cool light surfaces support long, legible browsing sessions.
- Motion explains hierarchy or confirms input, then gets out of the way.

## Colors

The palette is committed cobalt with the existing TechPad cyan identity, cool slate neutrals, and one controlled deep-orange signal.

### Primary

- **Counter Cobalt** (`cobalt-field`): owns large brand stages and dark-blue emphasis fields.
- **Action Cobalt** (`cobalt-action`): carries primary buttons, active navigation, prices, and direct shopping actions.
- **Focus Blue** (`cobalt-focus`): provides consistent keyboard focus and selected-state feedback.
- **Logo Cyan** (`logo-cyan`): belongs to the TechPad icon and small identity highlights, not full-page decoration.

### Secondary

- **Signal Orange** (`signal-orange`): communicates verified urgency such as low stock; it is not a competing page theme.

### Neutral

- **Canvas Slate** (`canvas`): the page background and quiet section field.
- **Panel Slate** (`panel`): product-image wells, skeletons, and secondary control surfaces.
- **Counter Border** (`border`): dividers and card boundaries.
- **Muted Slate** (`muted`): readable supporting copy.
- **Ink Slate** (`ink`): headings, product titles, and high-priority information.
- **Paper White** (`white`): cards, drawers, header, and high-contrast text on cobalt.

**The Brand Field Rule.** Blue may own large regions; orange never becomes a competing page background.

**The Action Signal Rule.** Orange appears only where it communicates low stock, an error boundary, or another verified retail condition.

## Typography

**Display Font:** Segoe UI Variable, with Aptos, Segoe UI, and system sans-serif fallbacks  
**Body Font:** Segoe UI Variable, with Aptos, Segoe UI, and system sans-serif fallbacks

**Character:** The single system stack feels compact, engineered, and immediately legible. Weight, scale, and spacing provide hierarchy without introducing a decorative webfont dependency.

### Hierarchy

- **Display** (800, responsive 28px to 68px, 0.95 line height): hero promises only, kept to two short lines.
- **Headline** (800, responsive 30px to 48px, tight tracking): major landing sections.
- **Title** (800, 18px, 1.25 line height): product, category, and capability names.
- **Body** (400, 16px, 1.75 line height): explanatory copy, generally limited to about 60 characters per line.
- **Label** (700, 14px): navigation, controls, prices, and status text. Uppercase with wide tracking is limited to the single hero eyebrow.

**The Product Name Rule.** Product names and prices carry more contrast and weight than supporting marketing prose.

## Layout

The landing page uses a fluid centered container capped at 1400px with 16px, 24px, and 32px responsive gutters. Wide layouts use an asymmetric split hero and four-column inventory grid; narrow layouts collapse to one column and turn categories into a touch-friendly horizontal snap rail. Section rhythm is 64px on standard surfaces and up to 96px for large closing sections.

The 72px sticky header remains compact while preserving 44px minimum targets. Layout must not depend on JavaScript viewport calculations, and the page minimum uses the dynamic viewport height so mobile browser chrome does not destabilize the shell.

## Elevation & Depth

Depth is a hybrid of tonal layering and restrained ambient shadows. Static content stays flat and bordered; the brand stage and temporary overlays receive structural shadow, while merchandise gains elevation only as interaction feedback.

### Shadow Vocabulary

- **Brand stage** (`0 24px 70px rgba(30,64,175,0.22)`): the single hero field.
- **Merchandise hover** (`0 20px 50px rgba(30,64,175,0.12)`): interactive product cards on fine pointers.
- **Floating control** (`0 8px 22px rgba(15,23,42,0.16)`): gallery buttons over imagery.
- **Drawer** (`-20px 0 60px rgba(15,23,42,0.20)`): temporary mobile navigation only.

**The Flat Counter Rule.** Product surfaces are flat at rest. Elevation is state feedback, not decoration.

## Shapes

Softly engineered corners define the system: 16px cards, 12px panels, and one 28px hero stage. Buttons and search fields use full pills; circular geometry is reserved for icon-only actions and gallery controls. One-pixel cool-slate borders keep white surfaces distinct without adding ornamental depth.

**The Circle Has a Job Rule.** Circles identify compact icon controls or numeric status; they do not decorate empty space.

## Components

### Buttons

- **Shape:** full pill for primary landing actions; 8px to 12px rounding remains available in dense application screens.
- **Primary:** action cobalt with white type, at least 44px high and normally 48px on the landing page.
- **Hover / Focus:** cobalt deepens over 150ms; active feedback scales to 0.97; keyboard focus uses a two-pixel focus-blue ring and offset.
- **Outline / Ghost:** outline actions use a pale cobalt boundary; ghost actions stay neutral until hover.

### Cards / Containers

- **Corner Style:** 16px for products and categories; 28px only for the brand stage.
- **Background:** paper white over canvas or panel slate image wells.
- **Shadow Strategy:** flat at rest, ambient cobalt shadow on hover when a fine pointer is available.
- **Border:** one-pixel counter border.
- **Internal Padding:** 16px on mobile and 20px on larger cards.

### Inputs / Fields

- **Style:** 48px pill field, canvas background, one-pixel slate border, and persistent text label for assistive technology.
- **Focus:** two-pixel focus-blue ring; no layout shift.
- **Error / Disabled:** use semantic red or reduced opacity while retaining readable text contrast.

### Navigation

The header uses native links and disclosure buttons with 44px targets, plain-language labels, and cobalt active states. Mobile navigation is a conditionally mounted right drawer with focus trapping, Escape support, scroll locking, and focus restoration.

### Product Gallery

Product imagery begins with the catalog thumbnail and exposes previous, next, and count controls on every input mode. Controls remain 44px even when the visible icon is smaller; gallery state is announced with descriptive image text.

## Do's and Don'ts

### Do:

- **Do** preserve the TechPad icon, cobalt identity, logo cyan, cool slate neutrals, and deep-orange signal.
- **Do** use real product and category imagery from the live catalog.
- **Do** keep search, categories, product links, cart state, authentication, and store-managed settings functional.
- **Do** provide loading, empty, error, focus, hover, active, reduced-motion, and reduced-transparency states.

### Don't:

- **Don't** invent customer counts, testimonials, promotion timers, sale prices, or shipping guarantees.
- **Don't** use neon RGB glow, purple drift, generic dashboard bento patterns, or decorative technical labels.
- **Don't** introduce another accent color or invert the page theme section by section.
- **Don't** hide product discovery behind animation or hover-only controls.
