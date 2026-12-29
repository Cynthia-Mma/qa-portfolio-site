---
layout: ../components/DocLayout.astro
title: Release QA report, portfolio v4.1
description: Regression and release test results for this version of the portfolio, as executed on 29 December 2026, with a go / no-go recommendation.
kind: exec
---

> **What this is:** the real test report for this site's v4.1 release, in the format I use for stakeholder release-readiness reports. Every number below comes from an executed run on the production build (`astro build` + `astro preview`). Nothing here is estimated.

## 1. Summary

**Recommendation: GO.** All automated suites passed with retries disabled. No open Critical or Major defects. Two coverage limitations are listed in section 6.

<div class="table-wrap" tabindex="0" role="region" aria-label="Summary">

| Suite | Tool | Executed | Passed | Failed |
|---|---|---|---|---|
| Release checks (pages, downloads, notebook, SEO files) | Postman / Newman 6 | 33 requests · 156 assertions | 156 | 0 |
| End-to-end, links, interactions, responsive, accessibility, v4.1 content | Cypress 13 (Electron 118) | 39 tests | 39 | 0 |
| Lighthouse (mobile, simulated throttling) | Lighthouse 12 | 3 pages | Perf 99–100 · A11y 100 · BP 100 · SEO 100 | – |
| Experiment-audit notebook | Python 3, pandas 3.0.5, NumPy 2.5.3 (nbclient) | 10 code cells, fresh kernel | Executed in order, no errors | – |
| Performance plan validity (v4 run, unchanged) | JMeter 5.6.3 | 29 samples, 3 threads | 29 | 0 |
| SQL validation evidence (v4 run, unchanged) | PostgreSQL 16 | 7 checks | 8/8 planted defects found, control passed | – |

</div>

## 2. Scope

**In scope:** all 21 pages in the sitemap plus the 404 page; CV download; certificate gallery; the Mercor Project case study; evidence downloads; navigation; filters; theme toggle; mobile menu; SEO files; accessibility (WCAG 2.2 A/AA automated subset).

**Out of scope:** third-party pages (LinkedIn, GitHub) beyond verifying the exact URLs; Vercel response headers (asserted by `npm run test:api:prod` after deployment, not against the local server).

## 3. Functional and link results

- Every page in the sitemap returns **200**; every internal `href`/`src` on every page resolves; every in-page `#anchor` has a target; unknown URLs return a real **404** page.
- CV download returns `application/pdf`, starts with `%PDF` and is over 20 KB.
- LinkedIn, GitHub and email links match the confirmed profile URLs exactly.
- All eight homepage sections are reachable from the navigation; navigation scrolls the section into view below the sticky header.
- Project and defect filters expose `aria-pressed`, hide non-matching items with the `hidden` attribute, and announce the result count.
- Theme toggle exposes state, persists across reloads, and falls back to the system colour scheme.
- **Console:** every Cypress test fails on any `console.error`; none occurred.

## 4. Responsive and accessibility results

- No horizontal overflow on any page at **320, 375, 768, 1024 and 1440 px**.
- Mobile menu opens and closes by mouse and keyboard; Escape closes it and returns focus to the toggle.
- **axe-core: 0 WCAG 2.0/2.1/2.2 A + AA violations** on all 21 pages × dark/light × 1280/375 px (84 page scans).
- Skip link is the first focusable element and moves focus to `main`; every link and button shows a ≥ 2 px focus outline; no page skips a heading level; mobile targets are ≥ 24 × 24 px.
- Manual screen-reader passes are **not** included here; they are listed as pending in the [accessibility audit](/accessibility-audit).

## 5. Performance

Lighthouse 12, mobile emulation with simulated throttling, local production build:

<div class="table-wrap" tabindex="0" role="region" aria-label="Lighthouse">

| Page | Perf | A11y | Best practices | SEO | FCP | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | 99 | 100 | 100 | 100 | 1.7 s | 1.7 s | 0 | 0 ms |
| `/projects/mercor-project` | 100 | 100 | 100 | 100 | 1.5 s | 1.5 s | 0 | 0 ms |
| `/evidence/experiment-audit` | 99 | 100 | 100 | 100 | 1.7 s | 1.7 s | 0 | 0 ms |

</div>

## 6. Defects found during this release

<div class="table-wrap" tabindex="0" role="region" aria-label="Defects">

| ID | Defect | Severity | Found by | Status |
|---|---|---|---|---|
| R-01 | `/evidence/bug-report` overflowed by 29 px at 320 px: an inline `<code>` span could not wrap | Major (WCAG 1.4.10) | `responsive.cy.js` | Fixed, retested |
| R-02 | Open Graph image referenced in metadata but missing (404) | Minor | Newman *Open Graph image* | Fixed, retested |
| R-03 | Axe contrast results varied between runs because text was scanned mid-fade | Test defect | Comparing runs | Tests now settle animations before scanning |
| R-04 | Render-blocking Google Fonts stylesheet (Lighthouse Perf 94, LCP 2.5 s) | Minor | Lighthouse | Fonts self-hosted, now 99 / 1.7 s |
| R-05 (v4.1) | "Applied" label green on the light alternate background measured 4.46:1 (< 4.5:1) | Serious (WCAG 1.4.3) | `accessibility.cy.js` (axe) | Light-theme green darkened; retested |
| R-06 (v4.1) | Generated notebook page jumped from h1 to h3 | Moderate (WCAG 1.3.1) | `accessibility.cy.js` heading-order test | Generator fixed; page regenerated |
| R-07 (v4.1) | With nine nav items, labels wrapped onto 2–3 lines at 1440 px | Major (usability) | Visual review | Shorter labels, no-wrap, menu below 1260 px; measured at 7 widths |
| R-08 (v4.1) | Flow diagram text overflowed its step boxes inside the narrower case-study column | Minor | Visual review | Container query stacks steps by available width; 0 px overflow measured |

</div>

### Limitations

- **Cross-browser:** Firefox and WebKit were not available in the test environment; v4.1 was tested in Electron 118 (Chromium). In the v4 run, the accessibility spec also passed 8/8 on Chrome 158 before a Cypress 13 runner incompatibility stopped that run. **Action:** run `npx cypress run --browser firefox` locally before major releases.
- **Certificate images:** both original Mercor certificates are published unmodified (byte-identical full-size files) and load at 320, 390 and 1440 px. The Mercor verification pages return 403 to automated requests, so the links were confirmed manually by the certificate holder.
- **Production headers** are verified after deployment with `npm run test:api:prod`.

## 7. How to reproduce

```bash
cd portfolio-v3
npm ci && npm run build
npx astro preview --port 4321 &
npm run test:api      # Newman
npm run test:e2e      # Cypress (all specs)
```

The same steps run in GitHub Actions on every push (`.github/workflows/qa.yml`).
