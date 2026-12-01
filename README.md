# Komboys landing page

A responsive React + TypeScript landing page for the Komboys GitHub organization. The visual direction follows the supplied banner: white space, hot-pink accents, oversized italic wordmark, pixel-cat orbit mark, sparkles, and subtle checker motifs.

## Run locally

```bash
pnpm install
pnpm dev
```

## Production build

```bash
pnpm build
pnpm preview
```

## Customize before publishing

1. Open `src/App.tsx`.
2. Update `GITHUB_ORG_URL` if the organization's URL differs.
3. Replace the three entries in `team` with real names, roles, handles, and avatar images if desired. The three avatar blocks are intentional placeholders.
4. Replace the sample entries in `projects` with repository names, descriptions, and real repository URLs.
5. Update the page description and title in `index.html` if needed.

The logo mark is also available as `public/komboys-mark.svg` for use as a favicon or standalone brand asset.

## Stack

- React 19 + TypeScript
- Vite 8
- Plain CSS (no UI framework required)
