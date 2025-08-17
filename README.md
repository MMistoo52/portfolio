# React Portfolio Starter

A minimal, mobile-first portfolio built with **React + Vite** and deployed to **GitHub Pages** via **GitHub Actions**.

## Quick Start

```bash
npm install
npm run dev
```

Edit your info in `src/data/site.js` (name, email, GitHub username, etc.).

## Deploy to GitHub Pages

1. Replace `REPO_NAME` in `vite.config.js` with your repository name (for project sites). For a user site (`username.github.io`), set `base: '/'`.
2. Commit and push to `main`.
3. The GitHub Action in `.github/workflows/deploy.yml` will build and publish the site to GitHub Pages.
4. In your repo settings → **Pages**, set **Source** to **GitHub Actions** (if not auto-configured).

More details:
- Vite static deploy docs: https://vite.dev/guide/static-deploy
- GitHub Pages with Actions: https://github.com/actions/deploy-pages