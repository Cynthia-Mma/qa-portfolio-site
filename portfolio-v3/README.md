# Cynthia Agwaraonye: QA Engineering Portfolio (v4)

Live: https://qa-portfolio-site-six.vercel.app

Astro static site. Content lives in data files; every page is tested in CI with Cypress and Newman.

## Structure

```
portfolio-v3/
├── src/
│   ├── data/
│   │   ├── site.js        ← identity, about, skills, experience, certifications, AI, defects
│   │   ├── projects.js    ← case studies (one object per /projects/<slug> page)
│   │   └── evidence.js    ← evidence cards and their provenance labels
│   ├── components/        ← Layout, Nav, Hero, About, Skills, Projects, Findings,
│   │                        Evidence, Accessibility, AIQuality, Experience, Contact, DocLayout…
│   ├── pages/
│   │   ├── index.astro
│   │   ├── projects/[slug].astro
│   │   ├── evidence/*.md            ← test plan, cases, BDD, bug report, SQL, rubric…
│   │   ├── accessibility-audit.md
│   │   ├── release-qa-report.md
│   │   └── 404.astro
│   └── styles/global.css
├── public/
│   ├── cv/Cynthia-Agwaraonye-QA-Engineer-CV.pdf
│   └── evidence/files/              ← downloadable .csv, .feature, .json, .jmx, .sql
├── cypress/                          ← e2e, links, responsive, interactions, accessibility
├── docs/AUDIT.md                     ← audit of v3 and what changed
└── vercel.json                       ← security headers, clean URLs
```

## Editing content

- Text, skills, roles: `src/data/site.js`
- Case studies: `src/data/projects.js`. Optional sections (scenarios, investigation…) only render when present. Leave them out rather than inventing content.
- Updating the CV: replace `public/cv/Cynthia-Agwaraonye-QA-Engineer-CV.pdf` (keep the filename).

**Rule:** only publish facts that are in the CV or otherwise confirmed. No client data, credentials or unreleased vulnerability detail.

## Run and test

```bash
npm ci
npm run dev                       # http://localhost:4321
npm run build && npx astro preview --port 4321 &
npm run test:api                  # Newman: pages, downloads, SEO files
npm run test:e2e                  # Cypress: all specs
npm run test:a11y                 # Cypress: accessibility only
npm run test:api:prod             # Newman against production, incl. security headers
```

## License

Content © Cynthia Agwaraonye. Code MIT (see `../LICENSE`).
