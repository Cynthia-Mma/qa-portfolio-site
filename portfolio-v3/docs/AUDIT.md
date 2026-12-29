# Portfolio audit: v3 (live as of 8 Dec 2026) → v4

Method: read the full v3 source, built it, ran axe-core (WCAG 2.x A/AA + best practice) in both themes at 1280 and 375 px, scripted keyboard checks, mobile screenshots, and compared every claim against the CV (`public/cv/…pdf`).

## A. Critical changes

| # | Finding | Why it matters | v4 |
|---|---|---|---|
| C-1 | **No CV download** anywhere on the site | Recruiters' primary action was impossible | CV linked in nav, hero, experience and contact; Cypress + Newman verify it's a real PDF |
| C-2 | **Bug wall published exploit-level detail of a named client's platform** (internal metadata IP/Redis/Postgres targets, exact private routes, alg=none token, password-hash leak) with no indication fixes shipped | Responsible-disclosure and contract risk; reads badly to security-aware employers | Defect class, impact and investigation kept; hostnames, payloads and private routes removed; disclosure note added |
| C-3 | **Accessibility failures on a site targeting accessibility roles**: 78 contrast failures (light), 14 (dark), no `main`, no skip link, heading skips, unlabelled state | Undermines the accessibility positioning directly | 14 issues fixed; 0 axe violations on all pages × 2 themes × 2 widths |
| C-4 | **Mobile navigation removed entirely below 680 px**; timeline text ≈4 px on phones | Most recruiters first open links on a phone | Disclosure menu; semantic timeline |
| C-5 | **Missing sections**: About, Experience, Education, Certifications, Accessibility, AI evaluation, test evidence | Half the target roles had no supporting content | All added, sourced from the CV |
| C-6 | **Security headers lost** in the v2 → v3 migration (`vercel.json` deleted) | Regression; easy for a QA reviewer to spot | Restored and asserted by `npm run test:api:prod` |

## B. Important improvements

| # | Finding | v4 |
|---|---|---|
| I-1 | Hero led with one client engagement's bug donut, not with Cynthia | Name, title, value proposition, specializations, CTAs; "at a glance" facts |
| I-2 | Inconsistent counts: "4 engagements" heading vs a "6 engagements" timeline | Single data source; experience list from the CV |
| I-3 | Case studies had 3 blocks (context, did, outcome); no scope, methodology, scenarios, investigation or evidence | 7 dedicated case-study pages with 11 sections each where facts exist |
| I-4 | No technical evidence: nothing a reviewer could open | 10 evidence items, each labelled *executed*, *sanitized sample* or *template* |
| I-5 | Vague or unsupported metrics: "100% release-cycle coverage"; absolute "everything gates the merge" | Removed or reworded to match the CV |
| I-6 | Duplicate "20+ workflows" tile copy between projects | Kept only where the CV states it (Rides, PharmaRun) |
| I-7 | SEO: no canonical, OG image, sitemap, robots, favicon, structured data; `site` pointed at the wrong domain | All added; Lighthouse SEO 100 |
| I-8 | Filtered cards hidden with `opacity:0` (still read by screen readers) and no `aria-pressed` | `hidden` + `aria-pressed` + live status |
| I-9 | All content `opacity:0` until JS ran | Progressive enhancement; nothing hidden without JS |
| I-10 | No tests at all in a QA engineer's repo | Cypress (27 tests), Newman (140 assertions), GitHub Actions gate |
| I-11 | DEPLOY.md contained leftover chat instructions ("Arena workspace", referral email) | Rewritten |

## C. Optional enhancements

- Add real screenshots or short recordings of public work (sanitized), when available.
- Publish a public repo of a personal automation project (e.g. Cypress + Newman against a public demo API).
- Add case-study detail for the Inventory Management System automation project (CV mentions it; no details available).
- Run manual screen-reader passes (listed in `/accessibility-audit`) and record the results.
- Run Cypress on Firefox locally before major releases.

## Positioning and content expansion (29 Dec 2026)

- Positioning: *Senior QA Engineer | AI/ML Evaluation | Data Quality | Test Automation | Software Quality Engineering*.
- Experience stated as **5+ years in software QA since April 2021**, distinguishing the 16-month internship from 4+ years in full-time QA roles (computed from CV dates).
- New **Senior QA engineering** section: problem → approach → result for four projects, a release-gate diagram, and 12 practice areas each linked to the project where it was applied.
- New **Mercor Project** role and case study (methods table, audit-workflow diagram, confidentiality note, no performance claims).
- **AI/ML & data quality** section expanded into A–D subsections, with every item labelled *Applied* (with where) or *Working knowledge*, plus an explicit scope statement.
- **Core technical stack** table grouped by use case.
- **Certification gallery** with dates and signatory; it shows original images when they are added to `src/assets/certificates/`.
- New executed evidence: **experiment-analysis audit notebook** (synthetic data).
