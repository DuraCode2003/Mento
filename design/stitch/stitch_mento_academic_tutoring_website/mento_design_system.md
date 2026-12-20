---
name: "Mento Academic Editorial Design System"
description: "Editorial, warm, and authoritative design system for Mento, an academic tutoring and learning-support agency serving Sri Lankan students studying in Australia."
---

## Overview

Mento's visual identity balances **Intelligent & Inspiring** warmth with an **Established, Trustworthy, and Professional** first impression. Inspired by modern editorial publishing and academic institutions, the interface relies on generous Warm Ivory and White breathing room (70% of the canvas), anchored by Deep Academic Navy typography and structural sections (15%), Intelligent Teal for primary lead-generation calls to action (8%), Soft Sage and Pale Teal for calm supportive surfaces (5%), and Warm Coral used sparingly for subtle human accents (2%).

- **Style:** Clean Editorial Minimalism — spacious 1200px max-width grids, crisp 1px borders (`#E1E6E3`), subtle ambient elevation, and authentic photography of South Asian university students and tutors.
- **Strict Constraints:** No generic SaaS dashboards, no excessive gradients, no glassmorphism (`backdrop-blur`), no cartoon or graduation-cap illustrations, and no e-commerce, checkout, or portal chrome.

## Colors

The palette preserves Mento's exact brand colours across light editorial surfaces and deep navy anchor sections.

- **Deep Academic Navy (`primary`):** `#18344B` — headings, brand authority, and high-trust anchor blocks.
- **Intelligent Teal (`secondary`):** `#347C78` — primary CTAs ("Talk to Our Team"), active highlights, and interactive accents.
- **Soft Sage (`tertiary`):** `#A9C9BC` — subtle supportive backgrounds and calm visual dividers.
- **Warm Coral (`accent`):** `#E5A17C` — used sparingly (2%) for editorial highlights and human warmth.
- **Warm Ivory (`surface`) & White (`surface-card`):** `#F6F5F0` and `#FFFFFF` — 70% of the visual field.
- **Footer Navy (`surface-footer`):** `#122A3B` — deep grounded footer surface.

```yaml
colors:
  primary: "#18344B"
  on-primary: "#FFFFFF"
  secondary: "#347C78"
  on-secondary: "#FFFFFF"
  tertiary: "#A9C9BC"
  on-tertiary: "#18344B"
  accent: "#E5A17C"
  on-accent: "#18344B"
  surface: "#F6F5F0"
  surface-card: "#FFFFFF"
  surface-tinted: "#EAF2EF"
  surface-footer: "#122A3B"
  on-surface: "#18344B"
  on-surface-body: "#405363"
  on-surface-muted: "#71808C"
  on-surface-footer: "#FFFFFF"
  on-surface-footer-muted: "#C4D1DC"
  outline: "#E1E6E3"
```

## Typography

A classic editorial pairing of **DM Serif Display** for authoritative, human-centred headlines and **Manrope** for crisp, legible body copy, navigation, buttons, and form labels. **Noto Sans Sinhala** is loaded as the Sinhala language fallback alongside Manrope.

```yaml
typography:
  display-lg:
    fontFamily: "DM Serif Display"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "DM Serif Display"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "DM Serif Display"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "DM Serif Display"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  headline-md:
    fontFamily: "DM Serif Display"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "DM Serif Display"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

Desktop layouts centre within a `1200px` maximum content container with generous section rhythm and 24px–32px horizontal gutters. Mobile layouts (`390px`) stack multi-column grids cleanly into single-column flows with 20px horizontal page padding and full-width accessible CTAs.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established primarily through surface alternation (`surface` Warm Ivory alternating with `surface-card` White and `surface-tinted` Pale Teal) and crisp 1px `outline` (`#E1E6E3`) borders. Cards use subtle, diffused ambient shadows (`shadow-sm`) only on hover or elevated focal blocks—never heavy drop shadows, neon glows, or frosted glass blur.

## Shapes

Consistent, refined rounded corners soften the academic authority without feeling playful or casual.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are calm, deliberate, and restrained. Interactive buttons, links, and FAQ accordions respond smoothly without bouncing or decorative looping animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  accordion-toggle:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, intelligent, clear, and respectful—never pushy, salesy, or jargon-heavy.
- **Capitalisation:** Title Case for navigation, primary CTAs, and section headings (`Your growth starts with understanding.` uses sentence case as specified); sentence case for descriptions and FAQs.
- **Academic Integrity:** Always frame Mento around teaching, guidance, and independent learning—never assignment completion, guaranteed grades, or automated matching.
- **Lead Generation:** Every CTA leads to personal human conversation (`Talk to Our Team`, `WhatsApp`, `Email`, or the simple 4-field enquiry form).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
