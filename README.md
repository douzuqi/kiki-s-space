# jack 的动漫宇宙

PC-first anime creator portfolio built with React and Vite. The current version is fully self-contained: all visual media is rendered with CSS and can be replaced later without changing the page structure.

## Run locally

```bash
pnpm install
pnpm dev
```

Create a production build with `pnpm build`.

## Deployment

- Vercel: the production project builds from the repository root and keeps Vite's `/` base path.
- GitHub Pages: pushes to `main` run `.github/workflows/deploy-pages.yml`. The workflow automatically builds with the `/kiki-s-space/` base path and publishes `dist` through GitHub Actions.

The two deployment targets share the same source without breaking local preview or root-relative assets on Vercel.

## Replace media

Search `src/App.jsx` for `REPLACE_MEDIA`. The marked regions are:

- Hero showreel: replace the contents of `.hero-media` with a muted, looping `<video>` while keeping `.media-label` if desired.
- Portrait: replace `.portrait-silhouette` with an `<img>`.
- Project cards: replace each `.project-visual` placeholder with an image or video.

The visible `PLACEHOLDER` labels are intentionally present for handoff and can be removed when final media is added.
