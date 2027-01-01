# michaelbrewer.github.io

Personal developer homepage and project showcase for [Michael Brewer](https://michaelbrewer.github.io/), built with **Astro 5**, **Tailwind CSS v4**, and **TypeScript**, deployed via GitHub Actions to GitHub Pages.

## Local Development

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm check    # astro check + astro build + dist verification tests
```

## Deployment

Pushes to `main` run type-checking, build the static site into `dist/`, verify output routes and links, and publish to GitHub Pages via `.github/workflows/deploy.yml`.

> **First-time GitHub Pages switch:** In **Repository Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions** (replacing the legacy Jekyll branch build).
