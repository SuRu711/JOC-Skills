# JOC Skills

Personal skill sharing site inspired by ClawHub, built with `Vite + React + TypeScript`.

## Local development

```bash
npm install
npm run dev
```

## Build and lint

```bash
npm run lint
npm run build
```

## Routes

- `/` home page
- `/skills` skill list with search and filters
- `/skills/:slug` skill detail page
- `/resources` external resource links

## Main data file

`src/data/skills.ts`

Each entry includes:

- `name`
- `slug`
- `summary`
- `notes`
- `status`
- `top20`
- `tags`
- `clawhubUrl`
- `githubSearchUrl`

If you want to keep expanding the site, most updates are just data changes in this file.
