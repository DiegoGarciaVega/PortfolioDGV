# PortfolioDGV

[![CI](https://github.com/DiegoGarciaVega/PortfolioDGV/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoGarciaVega/PortfolioDGV/actions/workflows/ci.yml)
[![Deploy](https://github.com/DiegoGarciaVega/PortfolioDGV/actions/workflows/deploy.yml/badge.svg)](https://github.com/DiegoGarciaVega/PortfolioDGV/actions/workflows/deploy.yml)

Personal site of Diego García Vega, AI Systems & HPC Engineer, in English and Spanish.

**https://diegogarciavega.github.io/PortfolioDGV/**

## Stack

- [Astro 5](https://astro.build/), static output, no UI framework
- Tailwind CSS 3 on top of CSS custom properties
- TypeScript in strict mode
- Onest variable font, self-hosted
- Canvas simulations, inline SVG and CSS scroll-driven animations, about 8 KB of JavaScript in all
- pnpm and Node 22

## Content

Every fact on the site lives in typed files, and the pages only render them:

| File | Contents |
|---|---|
| `src/data/profile.ts` | Experience, projects, publications, education, skills and certifications, in both languages |
| `src/data/story.ts` | The story told on the home page, in both languages |
| `src/data/ui.ts` | Interface strings. The type-check fails when a key is missing in one language |
| `src/data/visible.ts` | Filters that keep pending items off the pages |
| `src/data/learning-log.ts` | Momentum learning log, in Spanish only |

The home page shows the items marked `core`. The CV adds those marked `extended`.

## Routes

| English | Spanish | Page |
|---|---|---|
| `/` | `/es/` | Home |
| `/cv/` | `/es/cv/` | CV, designed to be printed or saved as PDF |
| | `/es/momentum/` | Learning log of the Momentum CSIC programme |

`/proyectos/`, `/contribuciones/` and `/certificados/` redirect to the learning log.

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev      # http://localhost:4321/PortfolioDGV/
pnpm build    # type-check and build to dist/
pnpm preview  # serve dist/
```

The social cards and PNG favicons in `public/` come from the site itself. Regenerate them after changing the name, the role or the hero:

```bash
pnpm exec playwright install chromium
pnpm build && pnpm preview   # leave it running
pnpm social-images           # in another terminal
```

`archive/` keeps original images that the site does not serve.

## CI/CD

- `ci.yml` runs on pull requests and on every branch except `main`: type-check, build, link check and Lighthouse (at least 90 for performance and 95 for accessibility, best practices and SEO, on mobile).
- `deploy.yml` publishes `main` to GitHub Pages.
- Dependabot proposes grouped updates every week.

## Licence

[MIT](LICENSE.txt)
