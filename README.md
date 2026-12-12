# Tiago Coelho — CV site

## Local development

```sh
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

```sh
npm run build    # static output in dist/
npm run preview  # preview the production build
npm run check    # Astro + TypeScript checks
```

## Editing content

All CV content lives in [`src/data/cv.ts`](src/data/cv.ts). The page is composed
from the components in `src/components/`.

- `profile` — name, intro, current focus, and social links.
- `experience` — jobs, product descriptions, highlights, tech tags, optional
  product links, and optional media.
- `education` — degree and certifications.
- `projects` — personal projects.

Palette, typography, layout, and motion decisions are documented in
[`DESIGN.md`](DESIGN.md).

Media is optional. Set `media` on an experience entry to a YouTube/Vimeo URL, a
local image, or a local video. Entries with no media render nothing.

## Deployment

Pushes to `main` deploy to GitHub Pages through
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The repository is
`22coelho/portfolio`, and Pages is configured to use GitHub Actions.

The site is served as a project site at
[`22coelho.github.io/portfolio`](https://22coelho.github.io/portfolio/), which is
why `base` is set to `/portfolio` in `astro.config.mjs`.

## Domain notes

The vocabulary for the CV content lives in [`GLOSSARY.md`](GLOSSARY.md).
