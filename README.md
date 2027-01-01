# Om Mahajan — Full-Stack, Mobile & AI Software Engineer

**Live Portfolio:** [https://ommahajan17.github.io/](https://ommahajan17.github.io/)

A bright, executive personal portfolio built with **HTML, CSS, and modern ES Modules** using a clean zero-dependency MVC architecture. Features interactive SVG data visualizations, bespoke architecture artwork, a plug-and-play `assets/` image system, live search & filtering, print-ready summary styling, and two refined light palettes (**Daylight Crisp** and **Warm Paper**).

## Run locally

### Option 1 — Node.js (Windows, macOS, Linux)
```powershell
npm run dev
```
Open **http://localhost:5173** in your browser. Zero `npm install` required.

### Option 2 — Python (no Node required)
- **Windows:** Double-click `run.bat` (or run `.\run.ps1`)
- **macOS / Linux:** Run `./run.sh`

### Option 3 — VS Code Live Server
Right-click `index.html` and choose **Open with Live Server**.

## Add your real photos & screenshots

Drop your images inside the matching `assets/` subfolders using the recommended filenames documented in [`assets/README.md`](./assets/README.md):

- `assets/profile/Om.jpeg` — Portrait on Home Hero & About
- `assets/projects/` — Covers for all 10 projects (`pashuarogya.jpg`, `curopilot.jpg`, `vortex.jpg`, `walletx.jpg`, `societysync.jpg`, `codexepert.svg`, `civic-connect.jpg`, `sahyog-setu.jpg`, `token-optimizer.svg`, `todo-app.jpg`)
- `assets/experience/arde-drdo.png`, `incubators-systems.png` — Optional organization logos (clean monogram fallback when omitted)
- `assets/publication/pashuarogya-paper.jpg` — Research paper cover / visual
- `assets/achievements/zeal-avishkar.jpg`, `sih-2025.jpg`, `prompt-engineering.jpg` — Achievement photos

Then run:

```powershell
npm run sync-assets
```

This updates `assets/manifest.json` automatically. Any slot left empty gracefully displays crisp built-in vector artwork with **zero broken images and zero 404 console errors**.

## Key features & visualizations

- **Home:** Executive split hero with `1:1` portrait frame (`Om.jpeg`), live constellation canvas, 4-column KPI bar, tech marquee, animated system pipeline, 6-axis Engineering Domain Radar chart, featured project showcase, experience preview, and IRE Journals research card.
- **About:** Bio narrative, portrait showcase, quick facts, 4-step Engineering Workflow, bright light-mode Code Inspector, and Academic Score Progression chart alongside Education cards.
- **Skills:** Interactive Donut chart across **6 categories (47 total skills)** — including **AI Engineering, LLMs & RAG** — with category filter pills, jump-to-section legend, share bars, and live search.
- **Experience:** Unified segmented summary bar, chronological Gantt timeline covering internships and dated projects, structured internship cards with verified org links, and engineering work principles.
- **Projects:** PashuArogya flagship spotlight, domain coverage bar, category filters with live counts, live keyword search, Grid/List layout toggle, **20+ mini-projects** 4-year B.E. Computer Engineering syllabus showcase, accessible **Project Details Modal** (architecture layers, Prev/Next navigation, lightbox zoom), and all 10 projects (`PashuArogya`, `CuroPilot`, `V.O.R.T.E.X`, `WalletX`, `Token Optimizer`, `CodeXepert`, `Civic Connect`, `Sahyog Setu`, `SocietySync`, `Todo App`).
- **Recognition:** Unified summary bar, featured IRE Journals publication cover with expandable author list, achievement photo cards, certifications grid + Google Drive certificates link, and academic comparison chart.
- **Resume (`#/resume`):** Dedicated live preview with exact **1-page A4 `@media print` PDF export** (`#resume-print-root` + `src/styles/resume.css`).
- **Contact:** Single-row availability/status bar (`Open to Software Engineering Jobs`, IST timezone, core stack, one-click `Copy contact info`), direct Email/Phone/LinkedIn/GitHub cards with Copy buttons, Pune map-grid card, quick-topic message templates, dismissible project topic prefill, live character counter, and validated `mailto:` draft composer.
- **Navigation & Print:** `Ctrl+K` / `⌘K` Command Palette (`Jump`), flagship Header & Footer, and click **Print PDF** (or `Ctrl+P`) for an exact 1-page A4 resume export.

## Architecture

```text
om-mahajan-portfolio/
├── index.html
├── package.json
├── netlify.toml
├── vercel.json
├── .nojekyll
├── README.md
├── robots.txt
├── run.bat / run.ps1 / run.sh
├── assets/
│   ├── manifest.json
│   ├── README.md
│   ├── profile/
│   ├── projects/
│   ├── experience/
│   ├── publication/
│   └── achievements/
├── public/
│   └── favicon.svg
├── scripts/
│   ├── dev-server.mjs
│   └── sync-assets.mjs
├── tests/
│   └── smoke-test.mjs
└── src/
    ├── app.js
    ├── models/
    │   ├── portfolioData.js
    │   └── portfolioModel.js
    ├── controllers/
    │   ├── portfolioController.js
    │   └── routerController.js
    ├── services/
    │   ├── assetService.js
    │   ├── constellationCanvas.js
    │   ├── contactService.js
    │   └── themeService.js
    ├── views/
    │   ├── components.js
    │   ├── visuals.js
    │   └── pages/
    │       ├── homeView.js
    │       ├── aboutView.js
    │       ├── skillsView.js
    │       ├── experienceView.js
    │       ├── projectsView.js
    │       ├── recognitionView.js
    │       ├── resumeView.js
    │       ├── contactView.js
    │       └── notFoundView.js
    └── styles/
        ├── tokens.css
        ├── base.css
        ├── components.css
        ├── pages.css
        ├── motion.css
        └── resume.css
```

## Edit content & social links

Edit [`src/models/portfolioData.js`](./src/models/portfolioData.js) — add your real LinkedIn, GitHub, GitLab URLs under `profile.links` and public project `repositoryUrl` links (empty strings stay cleanly hidden).

## Verification

```powershell
npm test
```

## Deployment & Advanced SEO

Static website using relative asset paths (`./...`), hash routes (`#/home`, `#/projects`, `#/resume`, etc.), optimized project imagery, PWA web manifest (`manifest.webmanifest`), Open Graph/Twitter cards, rich `<noscript>` crawler content, and JSON-LD `@graph` (`ProfilePage`, `Person`, `ScholarlyArticle`, and 9 `SoftwareApplication` entries).

Deploy directly to:

- **Netlify:** Preconfigured via [`netlify.toml`](./netlify.toml) (`publish = "."`, security headers, 7-day `/assets/` caching with `stale-while-revalidate`).
- **Vercel:** Preconfigured via [`vercel.json`](./vercel.json) (security headers and 7-day `/assets/` caching with `stale-while-revalidate`).
- **GitHub Pages:** Includes `.nojekyll` so static modules and assets are served as-is without Jekyll processing.

### One-command post-deploy SEO finalizer

Once your site is live at a real URL, run:

```powershell
npm run set-domain -- https://your-live-domain.com
```

This automatically adds `<link rel="canonical">`, `og:url`, `og:image` / `twitter:image` (using `public/og-preview.jpg`), switches `twitter:card` to `summary_large_image`, generates `sitemap.xml`, and adds `Sitemap:` to `robots.txt`. Redeploy after running it, then submit `sitemap.xml` in Google Search Console.
