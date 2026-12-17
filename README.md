# Alpsmee Studios

Animated React/Vite implementation of the Alpsmee Studios landing page.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The production output is written to `dist/`. The GitHub Pages production site continues to deploy from `main`; this work is on `feature/animated-studio-website` pending approval.

## Verification note

`npx tsc -b` passes. In the current Windows workspace, Application Control blocks the native Rollup/Vite binary, so `npm run build` must be run in a normal Node-enabled environment before deployment.
