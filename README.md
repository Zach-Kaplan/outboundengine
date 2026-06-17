# Outbound Engine

The shell for the outbound machine. Phase 0: a small web app that builds, runs,
and deploys. Nothing sends email yet — this is the foundation everything else
sits on.

## What each file is (plain English)

- `package.json` — the app's ID card: its name and the libraries it depends on.
- `next.config.js` — app-wide settings (empty for now; Vercel handles the build).
- `app/page.js` — the home page you see in the browser.
- `app/layout.js` — the frame wrapped around every page (loads the styles).
- `app/globals.css` — the look: colors, fonts, spacing. A small, deliberate set
  of "design tokens" so later screens share one consistent foundation.
- `app/api/health/route.js` — a tiny endpoint at `/api/health` that says "ok",
  so we can confirm the app is alive.
- `.gitignore` — files to keep out of the repo (e.g. node_modules, secrets).

## Run it on your machine

```bash
npm install      # download the libraries (one time)
npm run dev      # start it locally at http://localhost:3000
```

## Get the code into your repo (safe way — no tokens pasted anywhere)

Use GitHub's CLI, which logs in through your browser:

```bash
gh auth login            # GitHub.com -> HTTPS -> "Login with a web browser"
git init
git add .
git commit -m "Phase 0: deployable shell with health check"
git branch -M main
git remote add origin https://github.com/Zach-Kaplan/outboundengine.git
git push -u origin main
```

## Deploy to Vercel (no terminal needed)

1. Go to vercel.com and sign in with GitHub.
2. Click Add New -> Project, then Import the outboundengine repo.
3. Vercel auto-detects Next.js. Don't change anything. Click Deploy.
4. You get a live URL. Open it — you'll see the "Phase 0 is live" page, and
   /api/health returns {"status":"ok"}.

From then on, every push to main deploys automatically.

(Prefer the terminal? npm i -g vercel, then vercel and vercel --prod.)

## Next phase

The product knowledge base: a place to upload Easel's docs and the value points
the outreach will draw from.
