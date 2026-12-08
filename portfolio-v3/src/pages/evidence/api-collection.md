---
layout: ../../components/DocLayout.astro
title: Postman collection + Newman in CI
description: A real Postman collection that tests this website, run by Newman as a quality gate in GitHub Actions on every push.
kind: exec
downloads:
  - href: /evidence/files/portfolio-smoke.postman_collection.json
    label: Postman collection (v2.1)
---

> **What this is:** a working example of the pattern I use on products (tiered collections, assertions beyond status codes, Newman in CI as a gate, reports as artefacts), applied to the one system I can publish: this site. Results for this version are in the [release QA report](/release-qa-report).

## Structure

The collection mirrors the risk-based tiering I designed at PharmaRun, scaled down:

<div class="table-wrap" tabindex="0" role="region" aria-label="Collection structure">

| Folder | What it protects | Example assertions |
|---|---|---|
| **Tier 1 · Smoke** | The things a visitor does first | Home has one `h1`, a `<main>`, canonical + description; CV is a real PDF (`%PDF`, `application/pdf`, > 20 KB); unknown URLs return a real 404 |
| **Tier 2 · Case studies** | Every case study page | 200, HTML, renders the *Outcomes & impact* section, < 2 s |
| **Tier 2 · Evidence & audit** | Every evidence document | 200, HTML, landmark and heading structure |
| **Tier 2 · Downloads & SEO** | Files people download, crawler files | 200, non-empty; sitemap index; robots declares sitemap; OG image is PNG |

</div>

Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) are asserted when `checkHeaders=true`, because they are set by Vercel and not by the local preview server.

## Example request tests

```javascript
// Tier 1 · CV download is a real PDF
pm.test('status is 200', () => pm.response.to.have.status(200));
pm.test('content type is PDF', () =>
  pm.expect(pm.response.headers.get('Content-Type')).to.include('application/pdf'));
pm.test('body starts with %PDF', () =>
  pm.expect(pm.response.text().slice(0, 4)).to.eql('%PDF'));
pm.test('file is larger than 20 KB', () =>
  pm.expect(pm.response.responseSize).to.be.above(20000));
```

```javascript
// Tier 1 · Home links every case study (list held in a collection variable)
pm.test('every case study is linked from home', () => {
  JSON.parse(pm.collectionVariables.get('caseStudies'))
    .forEach((s) => pm.expect(html).to.include('/projects/' + s));
});
```

## Run it

```bash
# against production, including header checks
npx newman run portfolio-smoke.postman_collection.json \
  --env-var baseUrl=https://qa-portfolio-site-six.vercel.app \
  --env-var checkHeaders=true
```

## In CI

```yaml
# .github/workflows/qa.yml (excerpt)
- run: npm run build
- name: Serve production build
  run: |
    npx astro preview --port 4321 > preview.log 2>&1 &
    npx wait-on http://localhost:4321 --timeout 60000
- name: Newman (API-style release checks)
  run: npm run test:api -- --reporters cli,junit --reporter-junit-export reports/newman.xml
```

A failing assertion fails the job, which blocks the merge when branch protection is on. The JUnit report is uploaded as a build artefact.
