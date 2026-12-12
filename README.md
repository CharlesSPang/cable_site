# TELAROS US

Static site for https://telaros.co. Node 22+ and npm. Run `npm ci` then `npm run dev -- --local-protocol https` for local Workers preview.

## Cloudflare Workers Static Assets

Connect this repository's main branch to the existing Worker. Verify its name matches the "curly-disk-4b71" setting in wrangler.jsonc before deployment. Set build command to `npm run build`, deploy command to `npx wrangler deploy`, root to the repository root. The build emits dist/ with a static 404 page, sitemap, fonts and family PDFs. For manual deployment from an authenticated local environment use `npm run deploy`. Keep the existing custom domain attached to the intended Worker. No runtime bindings required.

## Merchandising

Edit catalog.mjs for family descriptions, checks and Academy articles. The current four families and generated images are illustrative. Replace with approved photos, exact SKU specifications, certification records and model datasheets as they become available. Amazon US links use brand search until verified ASINs or a Store URL are supplied. Bulk inquiry prepares a message for a customer to copy to an Amazon seller. No request is transmitted by this site. Shipping and return terms follow each listing.

## Structure

See [research and release criteria](RESEARCH.md) and [deployment](DEPLOY.md). The production branch is main. Use HTTPS locally because the Worker redirects HTTP.

- catalog.mjs: family and article copy
- projects.mjs: application paths and reference designs. Keep family and option order stable because saved project records use their indices.
- sections.mjs and build.mjs: static page generation, search, PDF and sitemap
- assets/site.js: selection, route calculations and local project list. No data is submitted to TELAROS.
