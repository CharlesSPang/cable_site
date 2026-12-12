# Deployment

This repository auto-deploys to the Cloudflare Worker `curly-disk-4b71`, which holds the
`telaros.co` and `www.telaros.co` custom domains.

- Build command: `npm run build` (runs `build.mjs`, emits `dist/`)
- Deploy command: `npx wrangler deploy`
- Entry: `src/worker.js` handles http -> https and www -> apex 301s, then serves `dist/` via the `ASSETS` binding
- `wrangler.jsonc` sets `run_worker_first: true`, so every request runs the Worker before assets are served

## Local

```
npm ci
npm run build
npx wrangler dev      # preview against the built dist/
```

## Notes

- Do not rename `name` in `wrangler.jsonc` without also moving the custom domains in Cloudflare,
  otherwise builds land on a new Worker and the live site never updates.
- `run_worker_first` makes every request billable as a Worker invocation (Free plan: 100k/day).
  If traffic grows, move the redirects to zone-level Redirect Rules and set it to `false`.
