---
layout: ../components/DocLayout.astro
title: Accessibility audit (WCAG 2.2 AA)
description: A demonstration audit of this portfolio's previous version, with severity, recommended fixes and retest results for the current site.
kind: demo
section: Accessibility
---

> **What this is:** a clearly labelled **demonstration audit**. The subject is a real site I can publish: the previous version of this portfolio. Automated and scripted checks were actually executed; the screen-reader pass is listed as manual steps to perform, not presented as done. Anyone can re-run the automated part with `npm run test:a11y`.

## 1. Objective

Determine whether the portfolio meets **WCAG 2.2 Level AA**, find barriers for keyboard, screen-reader, low-vision and mobile users, and verify the fixes in the current site.

## 2. Test environment

<div class="table-wrap" tabindex="0" role="region" aria-label="Environment">

| Item | Value |
|---|---|
| Subject | Production build of the previous version; retest on the current site |
| Browser | Chromium (Playwright / Cypress 13 runner), Linux |
| Viewports | 1280 × 800 desktop; 375 × 812 mobile; 320 px reflow check |
| Themes | Dark and light (the site ships both) |
| Motion | Normal and `prefers-reduced-motion: reduce` |
| Date | 8 December 2026 |

</div>

## 3. Criteria and method

- **Standard:** WCAG 2.2 A + AA (axe tags `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`, plus `best-practice` for diagnosis).
- **Automated:** axe-core 4.x on every page × 2 themes × 2 viewports.
- **Scripted keyboard checks:** tab order of the first stops, focus visibility, skip link, accessible names versus visible labels.
- **Code review:** semantics, ARIA state, how filtered content is hidden, motion.
- **Manual screen reader (pending):** see section 6.

## 4. Issues found in the previous version

<div class="table-wrap" tabindex="0" role="region" aria-label="Issues">

| ID | Issue | WCAG | Severity | Evidence | Fix | Retest |
|---|---|---|---|---|---|---|
| A-01 | Light theme: 78 text nodes below 4.5:1 (nav links, KPI labels, theme toggle, metadata) | 1.4.3 Contrast (AA) | Serious | axe `color-contrast`, 78 nodes @1280, 73 @375 | New light palette; muted text #4A5870 on #F7F9FC | Pass |
| A-02 | Dark theme: 14 metric labels below 4.5:1 on panels | 1.4.3 | Serious | axe `color-contrast`, 14 nodes | Muted text raised to #A3B1C6 | Pass |
| A-03 | No `<main>` landmark; 15 content blocks outside any landmark | 1.3.1 Info & Relationships (A) | Moderate | axe `landmark-one-main`, `region` | `header`, `nav`, `main`, `footer` landmarks | Pass |
| A-04 | No skip link: first Tab lands on the brand link, then six more stops before content | 2.4.1 Bypass Blocks (A) | Moderate | Scripted tab-order check | Skip link as first focusable element, targets `main` | Pass |
| A-05 | Heading level skipped (h2 → h4) in the bug wall | 1.3.1 | Moderate | axe `heading-order` | Hierarchy rebuilt; automated check across all pages | Pass |
| A-06 | Theme toggle accessible name "Toggle theme" does not contain its visible label ("☀ Light") | 2.5.3 Label in Name (A) | Moderate | Scripted name/label comparison | Visible label "Dark mode" is the name | Pass |
| A-07 | Theme toggle does not expose its state | 4.1.2 Name, Role, Value (A) | Moderate | Code review | `aria-pressed` reflects dark mode on/off | Pass |
| A-08 | Filter buttons show selection by colour only; state not exposed | 4.1.2; 1.4.1 Use of Colour (A) | Serious | Code review | `aria-pressed`, a group label, and a polite status message with the result count | Pass |
| A-09 | Filtered-out cards hidden with `opacity:0; height:0`: still in the accessibility tree, so screen readers read hidden items | 1.3.2 / 4.1.2 | Moderate | Code review | `hidden` attribute removes them for everyone | Pass |
| A-10 | Below 680 px all navigation links are hidden and there is no menu | Usability (no direct SC) | Major | Mobile screenshot | Disclosure menu with `aria-expanded`; Escape closes and returns focus | Pass |
| A-11 | Career timeline is an SVG whose text renders at ≈4 px on mobile; no text alternative | 1.4.4 Resize Text (AA); 1.1.1 (A) | Serious | Mobile screenshot | Replaced by a semantic ordered list | Pass |
| A-12 | All content starts at `opacity:0` in CSS and only appears when JavaScript runs | Robustness | Moderate | Code review | Reveal styles apply only when JS has added a `.js` class, and never under reduced motion | Pass |
| A-13 | Infinite animations (gradient name, pulsing dots) with no pause control | 2.2.2 Pause, Stop, Hide (A) | Minor | Code review | Infinite animations removed | Pass |
| A-14 | External links open in a new tab without warning | Advisory (G201) | Minor | Code review | Links open in the same tab | Pass |

</div>

**Totals (previous version):** 14 issues: 4 Serious, 1 Major (usability), 7 Moderate, 2 Minor.

## 5. Retest results (current site)

Executed with the Cypress suite (`cypress/e2e/accessibility.cy.js`) against the current production build:

<div class="table-wrap" tabindex="0" role="region" aria-label="Retest results">

| Check | Scope | Result |
|---|---|---|
| axe WCAG 2.0/2.1/2.2 A + AA | Every page in the sitemap × dark/light × 1280/375 px | **0 violations** |
| Skip link first, moves focus to `main` | Home | Pass |
| Visible focus indicator (≥ 2 px outline) on every link and button | Home | Pass |
| No skipped heading levels; one `h1` | Every page | Pass |
| Target size ≥ 24 × 24 px | Mobile home, open menu | Pass |
| No horizontal scroll (Reflow) | Every page at 320, 375, 768, 1024, 1440 px | Pass |
| Filter state, mobile menu, theme toggle (keyboard and ARIA) | Home | Pass |

</div>

Full numbers for this run are in the [release QA report](/release-qa-report).

## 6. Manual checks still to perform

Automated tools find only a subset of WCAG failures. These steps need a person and assistive technology, and are **not** claimed as done:

1. **NVDA + Firefox (Windows)** and **VoiceOver + Safari (macOS/iOS):** read the home page top to bottom; navigate by landmarks and headings; confirm filters announce "pressed" and the result count.
2. Open and close the mobile menu with VoiceOver on iOS; confirm the expanded state is announced.
3. **200% and 400% browser zoom:** no clipped or overlapping text.
4. Windows **High Contrast / forced colours:** focus indicators and buttons remain visible.
5. Case-study pages: the severity bar figure's caption and numbers are announced meaningfully.

## 7. Recommendations kept for future work

- Add `prefers-contrast: more` refinements.
- Re-run this audit, including the manual steps, after every major change.
