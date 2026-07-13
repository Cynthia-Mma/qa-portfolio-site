# Deploy portfolio-v3 to Vercel

Two paths, same result. Pick whichever's easier.

---

## Option A: Replace your existing Vercel site (recommended)

You already have `qa-portfolio-site` deployed with v2. Push v3 to the same repo and Vercel redeploys automatically.

### 1. Download the folder

Grab the whole `portfolio-v3/` folder from your Arena workspace onto your Mac. Put it somewhere memorable, e.g. `~/Desktop/qa-portfolio-v3/`.

### 2. Clone your existing repo locally (skip if you already have it)

```bash
cd ~/Desktop
git clone https://github.com/Cynthia-Mma/qa-portfolio-site.git
cd qa-portfolio-site
```

### 3. Delete the v2 files and copy v3 in

```bash
# from inside the qa-portfolio-site folder
rm -rf index.html vercel.json README.md

# copy everything from portfolio-v3
cp -r ~/Desktop/qa-portfolio-v3/* .
cp ~/Desktop/qa-portfolio-v3/.gitignore .
```

### 4. Push

```bash
git add .
git commit -m "Upgrade to Astro portfolio v3"
git push
```

That's it. Vercel sees the push, detects Astro automatically, runs `npm install && npm run build`, and deploys.

Your existing `qa-portfolio-site.vercel.app` URL now serves v3.

---

## Option B: Deploy v3 as a new site (keeps v2 live at the current URL)

Use this if you want to A/B test both live before committing.

### 1. Create a new GitHub repo

Go to [github.com/new](https://github.com/new), name it `qa-portfolio-v3`, public, no README.

### 2. Push v3

```bash
cd ~/Desktop/qa-portfolio-v3
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/Cynthia-Mma/qa-portfolio-v3.git
git push -u origin main
```

### 3. Import on Vercel

- [vercel.com/new](https://vercel.com/new) → find `qa-portfolio-v3` → **Import**
- Framework Preset: **Astro** (auto-detected)
- Leave everything else default
- Click **Deploy**

You'll get a new URL like `qa-portfolio-v3.vercel.app`.

---

## Local dev (before you push, if you want to preview)

```bash
cd ~/Desktop/qa-portfolio-v3
npm install
npm run dev
```

Opens `http://localhost:4321` — edit files, changes hot-reload.

To simulate the production build:

```bash
npm run build
npm run preview
```

---

## Editing content later

Everything lives in **`src/data/site.js`**. Change a case study, add a bug to the wall, tweak your KPIs — edit that one file, `git commit`, `git push`, and Vercel redeploys in ~30 seconds.

---

## Common snags

| Problem | Fix |
|---|---|
| `git push` asks for password | Use a GitHub personal access token in place of the password. github.com → Settings → Developer settings → Personal access tokens |
| Vercel build fails with "cannot find module 'astro'" | Delete `node_modules/` and `package-lock.json` locally, run `npm install` again, push |
| Fonts look wrong on first load | Google Fonts is loading; hard-refresh (Cmd+Shift+R) to warm the cache |
| Theme toggle doesn't persist | localStorage is per-browser. Clear it via DevTools → Application → Local Storage if you want to reset |

---

## Once it's live

Ping me the URL and I'll help you draft a LinkedIn post about the portfolio + a short update to the Paystack referral email.
