# Deploy free on GitHub Pages (and lock it down)

## 1. Create the repository

1. Sign in to GitHub → **New repository** → name it e.g. `celpip-prep` → **Public** → *Create*.
2. Upload the project: either drag-and-drop all files on the repo page (**Add file → Upload files**), or with git:

```bash
cd celpip-prep
git init -b main
git add .
git commit -m "CELPIP Prep Studio"
git remote add origin https://github.com/<your-username>/celpip-prep.git
git push -u origin main
```

> Make sure the hidden `.github/` folder and `.nojekyll` file are uploaded too (drag-and-drop may skip hidden files — use git or GitHub Desktop if so).

## 2. Turn on GitHub Pages

**Settings → Pages → Build and deployment → Source: “GitHub Actions”.**

Every push to `main` now runs `.github/workflows/deploy.yml`, which:

1. validates every test file (answer keys, question counts, SVG safety),
2. runs a security scan (no inline scripts, no HTML injection, no eval, no third-party scripts),
3. publishes only the public files to `https://<your-username>.github.io/celpip-prep/`.

If validation fails, nothing is deployed.

## 3. Make sure nobody else can change it

GitHub already only lets people **you** add as collaborators push to your repo. Anyone else can only *suggest* changes (fork + pull request), which you must approve. To make it airtight:

* **Settings → Branches → Add branch ruleset** (or *Add rule*) for `main`:
  * ✅ Require a pull request before merging (1 approval)
  * ✅ Require status checks to pass → select **validate**
  * ✅ Block force pushes · ✅ Restrict deletions
  * ✅ Require review from Code Owners (uses `.github/CODEOWNERS` — edit it to your username)
* **Settings → Actions → General:**
  * Workflow permissions → **Read repository contents** (default read-only)
  * Fork pull request workflows → **Require approval for all outside collaborators**
* **Settings → Environments → github-pages:** Deployment branches → **Selected branches: main**.
* **Your account:** turn on **two-factor authentication** (Settings → Password and authentication).
* **Settings → Code security:** enable **Dependabot alerts** and **Secret scanning** (free for public repos).

## 4. Security built into the site

* **Static site, no server, no database** → nothing to hack server-side, no user data stored remotely.
* **Strict Content-Security-Policy** (in `index.html`): only the site’s own scripts run; no inline JavaScript, no plugins, no frames, no form posts. Network calls are allowed only to the optional free AI providers the user chooses.
* **No HTML injection:** all text is inserted with `textContent`; images from test packs are shown through `<img src="data:…">`, which can never run scripts. CI blocks `innerHTML`, `eval`, inline scripts and third-party scripts.
* **HTTPS** is enforced by GitHub Pages (tick *Enforce HTTPS* in Settings → Pages).
* **Privacy:** answers, recordings and progress stay in the user’s browser (`localStorage`). API keys (optional) are stored only in that user’s browser and sent only to the provider they chose. `referrer` is disabled.

## 5. Custom domain (optional, still free except the domain)

Settings → Pages → Custom domain → enter `celpipprep.yourdomain.com`, add the CNAME record at your DNS provider, then tick **Enforce HTTPS**.

## Alternatives

The same folder works unchanged on **Netlify**, **Cloudflare Pages** or **Vercel** (free tiers): point them at the repo, no build command, publish directory `/`.
