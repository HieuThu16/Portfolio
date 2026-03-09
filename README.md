# Portfolio

Static Next.js portfolio deployed to GitHub Pages.

## Scripts

- `pnpm dev`
- `pnpm build`
- `pnpm typecheck`

## Deployment

This repo is configured for static export with GitHub Pages.

- `next.config.mjs` derives `basePath` from `GITHUB_REPOSITORY` during production builds.
- The deployed site path therefore matches the repository name automatically.
- To publish at `/Portfolio`, the GitHub repository itself must be named `Portfolio`.
- The current local `origin` decides which repository GitHub Actions deploys to.
