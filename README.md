# Bright Future Academy — Website

A premium school website built with Vite + React, Tailwind CSS, Framer Motion and React Router.

This README explains how to set up the project locally, build a production bundle, and deploy the site (Vercel recommended). It also documents important conventions used in the codebase (assets, routing, and content locations).

---

## Quick Project Overview

- Framework: React (Vite)
- Styling: Tailwind CSS
- Routing: react-router-dom (`BrowserRouter`)
- Animations: Framer Motion
- Icons: React Icons
- Folder highlights:
	- `src/` — application source
	- `src/assets/` — images and media used by the site
	- `src/components/` — React components and pages
	- `src/data/siteContent.js` — central place for page copy and site data

---

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm (or yarn)
- A terminal (Linux/macOS/Windows)

---

## Local development

Install dependencies:

```bash
npm install
```

Start the dev server (hot reloading):

```bash
npm run dev
```

Open the app at the printed local URL (usually `http://localhost:5173`).

Notes:
- The project uses `BrowserRouter`. For local dev `npm run dev` handles client-side routing automatically. For production hosting you must configure your host to rewrite unknown paths to `index.html` (see the Deployment section).

---

## Build and preview production

Create a production build with Vite:

```bash
npm run build
```

Preview the built `dist/` directory locally (optional):

```bash
npx serve dist
# or
npx http-server dist -p 5000
```

This helps verify the production bundle before deploying.

---

## Where to change site content

- `src/data/siteContent.js` — main place to update navigation, hero text, gallery items, programs, admissions text, and other copy. Changing content here updates pages without touching component structure.
- Images: `src/assets/` — import images from components or data file. Vite inlines/ hashes asset filenames during build.

Example: the gallery uses objects with `title`, `text` and `media` where `media` is an imported file from `src/assets/`.

---

## Hero / Open House card

- The hero component is at `src/components/sections/Hero.jsx`.
- Small Open House card below the main hero image uses a unique `hero.png` image by default and contains this short invite:
	- "Open house this month — Meet our teachers and explore our campus community."
- To change that image or text, edit `Hero.jsx` and/or `src/data/siteContent.js`.

---

## Routing and SPA notes

- We use `BrowserRouter`. Hosting must rewrite requests to `index.html` so client-side routing works for deep links like `/programs`.
- If your host does not support rewrites, use `HashRouter` or configure redirects on the host (Netlify/ Vercel handle rewrites automatically).

---

## Recommended deployment options

### Vercel (recommended)
- Automatic Git-based deploys, free SSL and simple domain setup.
- Build command: `npm run build` — Output directory: `dist`.

Steps:
1. Push your repo to GitHub.
2. Import repo in Vercel.
3. Configure build command and output directory if needed.
4. Deploy and add your custom domain.

### Netlify
- Connect the repo and set build command `npm run build` and publish directory `dist`.
- Add `_redirects` file in `public/` with this line to support SPA routing:

```
/*  /index.html  200
```

### GitHub Pages (if needed)
- Works with `gh-pages` but prefer `HashRouter` for client routing or deploy a branch with `dist` and make sure deep links are handled.

### S3 + CloudFront
- Upload `dist` to S3 and use CloudFront with an origin pointing to S3. Configure default root object to `index.html` and use a behavior that rewrites 404s to index for SPA routing.

---

## Continuous Deployment and environment variables

- Vercel/Netlify provide UI to set environment variables (e.g., `VITE_API_URL`).
- Do not commit secrets — use host env settings.

---

## Adding images

- Place images in `src/assets/` and import using relative imports, e.g. `import hero from '../assets/hero.png'`.
- During build Vite will fingerprint (hash) file names — browsers will fetch new assets when content changes.
- Use `loading="lazy"` on non-critical images for performance.

---

## Tests and linting

This starter does not include a test harness by default. If you add tests, keep `npm test` script updated.

---

## Contributing

- Create a branch, commit changes with clear messages, and open a pull request.
- Keep layout and component conventions consistent. Prefer updating `siteContent.js` for copy changes rather than hard-coding text in components.

---

## Quick commands

```bash
# install
npm install

# dev
npm run dev

# build
npm run build

# preview production build
npx serve dist
```

---

## Need help deploying?

Tell me which hosting provider you prefer (Vercel / Netlify / GitHub Pages / S3+CloudFront) and I will prepare the exact steps and any extra files (like `_redirects` or GitHub Actions workflow) and the commands you need to run.

---

## Contact

For development help or content updates, edit `src/data/siteContent.js` or open an issue in the repo after pushing to GitHub.

---

Thank you — Bright Future Academy website is ready for production deployment. If you want, I can create the GitHub repo scaffolding and a Vercel deployment config next.
