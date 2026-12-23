# Sreeraj R: DevOps & Cloud Engineer

[![CI/CD](https://github.com/Sreerajraveendran/sreerajcv/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Sreerajraveendran/sreerajcv/actions/workflows/ci-cd.yml)

Portfolio and printable resume, with architecture diagrams and case studies for three projects: SeniorOps AI, PharmaCore and NurseConnect.

**Live:** https://sreerajraveendran.github.io/sreerajcv/

## Stack
React, TypeScript, Vite, Tailwind CSS and Framer Motion. Hosted on GitHub Pages.

## Run locally
Needs Node.js 22.12 or newer.

```bash
npm ci
npm run dev      # http://localhost:5173/sreerajcv/
npm run lint
npm run build
```

All project content is in `src/data/portfolio.ts`.

## How it deploys
[`ci-cd.yml`](.github/workflows/ci-cd.yml) runs lint, a type check, the build and a headless Chrome test on every pull request. On `main`, the build that passed is published to GitHub Pages. No secrets are stored.
