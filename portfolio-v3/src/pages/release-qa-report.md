---
layout: ../components/DocLayout.astro
title: Release QA report, portfolio v4
description: Regression and release test results for this version of the portfolio, as executed on 8 December 2026, with a go / no-go recommendation.
kind: exec
---

> **What this is:** the real test report for this site's v4 release, in the format I use for stakeholder release-readiness reports. Every number below comes from an executed run on the production build (`astro build` + `astro preview`). Nothing here is estimated.

## 1. Summary

**Recommendation: GO.** All automated suites passed with retries disabled. No open Critical or Major defects. Two coverage limitations are listed in section 6.

<div class="table-wrap" tabindex="0" role="region" aria-label="Summary">

| Suite | Tool | Executed | Passed | Failed |
|---|---|---|---|---|
| Release checks (pages, downloads, SEO files) | Postman / Newman 6 | 30 requests · 140 assertions | 140 | 0 |
| End-to-end, links, interactions, responsive, accessibility | Cypress 13 (Electron 118) | 27 tests | 27 | 0 |
| Accessibility spec, second engine | Cypress 13 (Chrome 158) | 8 tests | 8 | 0 |
| Lighthouse (mobile, simulated throttling) | Lighthouse 12 | 3 pages | Perf 99 · A11y 100 · BP 100 · SEO 100 | – |
| Performance plan validity | JMeter 5.6.3 | 29 samples, 3 threads | 29 | 0 |
| SQL validation evidence | PostgreSQL 16 | 7 checks | 8/8 planted defects found, control passed | – |

</div>

## 2. Scope

**In scope:** all 19 pages in the sitemap plus the 404 page; CV download; evidence downloads; navigation; filters; theme toggle; mobile menu; SEO files; accessibility (WCAG 2.2 A/AA automated subset).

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
- **axe-core: 0 WCAG 2.0/2.1/2.2 A + AA violations** on all 19 pages × dark/light × 1280/375 px (76 page scans).
- Skip link is the first focusable element and moves focus to `main`; every link and button shows a ≥ 2 px focus outline; no page skips a heading level; mobile targets are ≥ 24 × 24 px.
- Manual screen-reader passes are **not** included here; they are listed as pending in the [accessibility audit](/accessibility-audit).

## 5. Performance

Lighthouse 12, mobile emulation with simulated throttling, local production build:

<div class="table-wrap" tabindex="0" role="region" aria-label="Lighthouse">

| Page | Perf | A11y | Best practices | SEO | FCP | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | 99 | 100 | 100 | 100 | 1.7 s | 1.7 s | 0.003 | 0 ms |
| `/projects/kare-healthcare-marketplace` | 99 | 100 | 100 | 100 | 1.7 s | 1.7 s | 0 | 0 ms |
| `/evidence/sql-validation` | 99 | 100 | 100 | 100 | 1.7 s | 1.7 s | 0 | 0 ms |

</div>

## 6. Defects found during this release

<div class="table-wrap" tabindex="0" role="region" aria-label="Defects">

| ID | Defect | Severity | Found by | Status |
|---|---|---|---|---|
| R-01 | `/evidence/bug-report` overflowed by 29 px at 320 px: an inline `<code>` span could not wrap | Major (WCAG 1.4.10) | `responsive.cy.js` | Fixed, retested |
| R-02 | Open Graph image referenced in metadata but missing (404) | Minor | Newman *Open Graph image* | Fixed, retested |
| R-03 | Axe contrast results varied between runs because text was scanned mid-fade | Test defect | Comparing runs | Tests now settle animations before scanning |
| R-04 | Render-blocking Google Fonts stylesheet (Lighthouse Perf 94, LCP 2.5 s) | Minor | Lighthouse | Fonts self-hosted, now 99 / 1.7 s |

</div>

### Limitations

- **Cross-browser:** Firefox and WebKit were not available in the test environment. Chromium-based engines only (Electron 118 and Chrome 158). The full Cypress run on Chrome 158 stopped after the accessibility spec because of a Cypress 13 runner incompatibility with that browser version; the spec that ran passed 8/8. **Action:** run `npx cypress run --browser firefox` locally before major releases.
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
