# Deploying

The Vercel project for `cynthia-agwaraonye.vercel.app` (the old `qa-portfolio-site-six.vercel.app` address redirects to it) builds from this repository with **Root Directory = `portfolio-v3`** (that is how v3 is deployed today). Vercel detects Astro automatically. `vercel.json` sets security headers, clean URLs and an install command that skips the Cypress binary (not needed to build the site).

## Normal release

1. Merge the branch into `main` (or push to `main`).
2. GitHub Actions runs the **QA** workflow (build → Newman → Cypress). Check it is green.
3. Vercel deploys `main` automatically.
4. Verify production, including headers:
   ```bash
   cd portfolio-v3
   npm ci
   npm run test:api:prod
   ```

## Preview a branch first

Every pushed branch gets a Vercel preview URL (shown on the pull request). Run the checks against it:

```bash
npx newman run public/evidence/files/portfolio-smoke.postman_collection.json --env-var baseUrl=<preview-url> --env-var checkHeaders=true
```

## Make the QA workflow block merges (optional)

GitHub → Settings → Branches → add a rule for `main` → *Require status checks to pass* → select **qa**.

## Troubleshooting

| Problem | Fix |
|---|---|
| Vercel build can't find `astro` | Root Directory must be `portfolio-v3` |
| Cypress can't start locally | `npx cypress install` (the binary is skipped only on Vercel) |
| Header checks fail locally | Expected: headers come from Vercel. Use `test:api:prod` against a deployment |
