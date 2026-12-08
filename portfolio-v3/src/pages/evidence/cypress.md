---
layout: ../../components/DocLayout.astro
title: Cypress automation suite
description: End-to-end, link, responsive and accessibility tests for this portfolio, structured the way I structure product suites.
kind: exec
---

> **What this is:** the real Cypress suite that gates this site in CI ([source on GitHub](https://github.com/Cynthia-Mma/qa-portfolio-site/tree/main/portfolio-v3/cypress)). Results for this version are in the [release QA report](/release-qa-report).

## Suite layout

<div class="table-wrap" tabindex="0" role="region" aria-label="Spec files">

| Spec | Covers |
|---|---|
| `smoke.cy.js` | Name/title/value proposition, CV is a real PDF, correct LinkedIn/GitHub/email, every section reachable from nav, nav scroll |
| `links.cy.js` | Every page in the sitemap returns 200; every internal `href`/`src` on every page resolves; every `#anchor` target exists; real 404 |
| `interactions.cy.js` | Filters expose `aria-pressed` and use `hidden`; theme toggle state and persistence; system-theme fallback; case-study sections and TOC |
| `responsive.cy.js` | No horizontal overflow on any page at 320, 375, 768, 1024 and 1440 px; mobile menu by mouse and keyboard (Escape returns focus) |
| `accessibility.cy.js` | axe-core WCAG 2.0/2.1/2.2 A + AA on every page in both themes at desktop and mobile; skip link; visible focus on every control; heading order; 24 px targets |

</div>

Two design choices worth calling out:

- **Pages come from the sitemap**, so a new page is covered by link, responsive and accessibility checks without anyone editing a test.
- **A console error fails the test**: `console.error` is stubbed before every page load and asserted in `afterEach`.

## Example: data-driven broken-link check

```javascript
it('every page in the sitemap returns 200, and so does every internal href/src on it', () => {
  const checked = new Set();
  cy.sitePaths().then((paths) => {
    paths.forEach((path) => {
      cy.request(path).its('status').should('eq', 200);
      cy.visit(path);
      cy.get('a[href], link[href], img[src], script[src]').each(($el) => {
        const raw = $el.attr('href') || $el.attr('src');
        if (!raw || /^(mailto:|tel:|#)/.test(raw)) return;
        const url = new URL(raw, Cypress.config('baseUrl') + path);
        if (url.origin !== new URL(Cypress.config('baseUrl')).origin || checked.has(url.pathname)) return;
        checked.add(url.pathname);
        cy.request({ url: url.pathname, failOnStatusCode: false })
          .its('status').should('eq', 200);
      });
    });
  });
});
```

## Example: accessibility state, not just appearance

```javascript
it('project filter exposes state and hides non-matching cards from everyone', () => {
  cy.visit('/');
  cy.contains('[data-filter-group="projects"] button', 'Healthcare')
    .click().should('have.attr', 'aria-pressed', 'true');
  cy.get('[data-filter-item="projects"]:visible')
    .each(($c) => expect($c.attr('data-tags')).to.eq('Healthcare'));
  // hidden attribute (not opacity:0) removes cards from the accessibility tree
  cy.get('[data-filter-item="projects"][hidden]').should('have.length.greaterThan', 0);
});
```

## Example: axe on every page, both themes, two viewports

```javascript
[['dark', 1280], ['light', 1280], ['dark', 375], ['light', 375]].forEach(([theme, w]) => {
  it(`every page has zero axe WCAG A/AA violations (${theme}, ${w}px)`, () => {
    cy.viewport(w, 800);
    cy.sitePaths().then((paths) => paths.forEach((path) => {
      cy.visitThemed(path, theme);
      cy.checkA11yWcag();   // wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa
    }));
  });
});
```

## Run it

```bash
npm ci && npm run build
npx astro preview --port 4321 &
npm run test:e2e          # or: npm run test:a11y
```
