---
name: "AskPilot Design System"
description: "Calm, reassuring Apple HIG-inspired mobile design system for AskPilot: Turbulence Forecast, built on deep ink navy, warm amber, calm teal, and semantic turbulence color coding."
---

## Overview

AskPilot is an iOS turbulence forecast and fear-of-flying relief companion for nervous flyers in the US. The design system combines **Apple HIG clarity** with **editorial minimalism**: generous whitespace, soft off-white surfaces, refined typographic hierarchy, and zero visual clutter. Every screen focuses on one primary action and calm, authoritative reassurance—never alarmist, never decorated with gratuitous gradients.

- **Audience:** Nervous flyers in the US seeking pre-flight clarity, pilot-grounded explanations, and simple alerts.
- **Theme Polarity:** Light mode by default (soft off-white canvas with crisp white elevated cards and deep ink-navy typography).

## Colors

The palette pairs a **Deep Ink Navy** (`#141B2D`) primary anchor with **Calm Teal** (`#006A61`) for reassurance and **Warm Amber** (`#904D00` / `#F59E0B`) for highlights and key moments. Turbulence severity uses a strict, universal three-tier semantic code everywhere in the app—on timelines, route maps, and summary badges—always paired with a text label:

- **Smooth = Green** (`turb-smooth` / `turb-smooth-bg`)
- **Light = Yellow** (`turb-light` / `turb-light-bg`)
- **Moderate = Orange** (`turb-moderate` / `turb-moderate-bg`)

```yaml
colors:
  primary: "#141B2D"
  on-primary: "#FFFFFF"
  primary-container: "#E6EBF5"
  on-primary-container: "#141B2D"
  secondary: "#006A61"
  on-secondary: "#FFFFFF"
  secondary-container: "#D8F5F0"
  on-secondary-container: "#004D46"
  tertiary: "#904D00"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#FFF0E0"
  on-tertiary-container: "#6E3900"
  amber-accent: "#F59E0B"
  teal-accent: "#14B8A6"
  turb-smooth: "#15803D"
  on-turb-smooth: "#FFFFFF"
  turb-smooth-bg: "#DCFCE7"
  on-turb-smooth-bg: "#14532D"
  turb-light: "#A16207"
  on-turb-light: "#FFFFFF"
  turb-light-bg: "#FEF9C3"
  on-turb-light-bg: "#713F12"
  turb-moderate: "#C2410C"
  on-turb-moderate: "#FFFFFF"
  turb-moderate-bg: "#FFEDD5"
  on-turb-moderate-bg: "#7C2D12"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  surface: "#F7F8FA"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#EFF2F7"
  surface-container: "#E5E9F2"
  surface-container-high: "#DCE1EC"
  on-surface: "#0B1324"
  on-surface-variant: "#475166"
  outline: "#6F778C"
  outline-variant: "#D4DAE6"
```

## Typography

**Red Hat Text** anchors display, headline, and title levels with calm geometric authority. **Instrument Sans** handles body copy, form labels, and navigation with crisp legibility at small mobile sizes. **Red Hat Mono** formats airport codes (`JFK → LAX`), 12-hour timestamps, altitudes, and distances with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.35px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Red Hat Text"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 17px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

Mobile-first single-column iOS layout (`390px` frame) with generous `20px` horizontal page margins and a strict `4px` / `8px` spacing scale. Sections are separated by `20px–24px` vertical gaps so every screen breathes and scans effortlessly.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  page-margin: 20px
  section: 28px
```

## Elevation & Depth

AskPilot uses **tonal layering** (`surface` `#F7F8FA` canvas with `surface-container-lowest` `#FFFFFF` cards) paired with `1px` low-contrast `outline-variant` borders and ultra-soft ambient shadows (`0 2px 8px rgba(11, 19, 36, 0.04)`). No heavy drop shadows, no glassmorphism blur, and no decorative neon glows.

## Shapes

Native iOS rounded geometry: generous `16px`–`20px` card corners, `14px` primary CTA buttons, and `9999px` pills for turbulence severity badges and filter chips.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 14px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Calm, unhurried transitions (`150ms`–`220ms` `ease-out`) on tap states, segment selection, and paywall plan selection. Nothing pulses or bounces.

```yaml
motion:
  tap:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, grounded, aviation-literate, reassuring—written like a seasoned commercial captain explaining weather to a passenger. Never alarmist, never salesy.
- **Formatting:** US travel conventions everywhere—IATA airport codes (`JFK → LAX`), 12-hour clock (`8:30 AM EDT`), statute miles (`2,475 mi`), and feet (`36,000 ft`).
- **Action Labels:** Clear outcome verbs (`Check Turbulence`, `Unlock Full Briefing`, `Save Trip & Reminders`).
- **Constraints:** No flight-number lookup, no live flight tracking, and no AI chat.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
