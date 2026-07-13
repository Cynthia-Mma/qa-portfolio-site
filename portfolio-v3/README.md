# Cynthia Agwaraonye — QA Portfolio v3

Astro-based portfolio site. Ships pure HTML by default, adds JS only where it earns its keep.

## What's new in v3

- Dark theme by default with a working **light/dark toggle** (persisted to localStorage)
- **Sticky nav** with smooth-scroll section links
- **Animated hero name** with a moving gradient
- **Scroll-triggered fade-in** across every card (respects `prefers-reduced-motion`)
- **Filterable case studies** (All / Healthtech / Edtech / Marketplace)
- **Filterable bug wall** (All / Critical / Major)
- **Hover-lift** on KPIs, principles, cases, findings, expertise blocks
- **Animated donut ring** draws itself on page load
- **Pulsing live dot** on the nav brand mark
- Component-based codebase so future edits are easy

## Structure

```
src/
├── components/
│   ├── Layout.astro       ← wraps everything, includes theme + reveal JS
│   ├── Nav.astro
│   ├── Hero.astro
│   ├── DonutRing.astro
│   ├── KpiStrip.astro
│   ├── Approach.astro
│   ├── Timeline.astro
│   ├── Cases.astro
│   ├── Findings.astro
│   ├── Toolbelt.astro
│   └── Contact.astro
├── data/
│   └── site.js            ← single source of truth for all content
├── pages/
│   └── index.astro
└── styles/
    └── global.css
```

## Editing content

Everything lives in `src/data/site.js`. Change a case study, add a new finding, tweak the KPIs — all in one file, no HTML editing needed.

## Local dev

```bash
npm install
npm run dev      # opens localhost:4321
```

## Build

```bash
npm run build    # outputs static site to ./dist
npm run preview  # preview the built site
```

## Deploy to Vercel

Vercel auto-detects Astro. Push this folder to a Git repo, import it on Vercel, click Deploy. No config needed.

Or via CLI:

```bash
npm install -g vercel
vercel --prod
```

## License

Content © Cynthia Agwaraonye. Code MIT.
