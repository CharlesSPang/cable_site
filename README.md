# TELAROS US

Static site for https://telaros.co. Node 22+ and npm. Run `npm ci` then `npm run dev` for local Workers preview.

## Cloudflare Workers Static Assets

Connect this repository's main branch to the existing Worker. Verify its name matches the "telaros-site" setting in wrangler.jsonc before deployment. Set build command to `npm run build`, deploy command to `npx wrangler deploy`, root to the repository root. The build emits dist/ with a static 404 page, sitemap, fonts and family PDFs. For manual deployment from an authenticated local environment use `npm run deploy`. Keep the existing custom domain attached to the intended Worker. No runtime bindings required.

## Merchandising

Edit catalog.mjs for family descriptions, checks and Academy articles. The current four families and generated images are illustrative. Replace with approved photos, exact SKU specifications, certification records and model datasheets as they become available. Amazon US links use brand search until verified ASINs or a Store URL are supplied. Bulk inquiry prepares a message for a customer to copy to an Amazon seller. No request is transmitted by this site. Shipping and return terms follow each listing.

## Design research

- [Southwire](https://www.southwire.com/) combines product and industry navigation, COMEX information and dealer routing. TELAROS uses a compact catalog with switchable entry points and external purchasing.
- [Belden](https://www.belden.com/) returned an access challenge during review. The supplied brief informed the application labels and links between guides and product families.
- [trueCABLE](https://www.truecable.com/) pairs Cable Academy with shopping, rewards and explicit delivery terms. Guides here link to the relevant family. Amazon determines delivery eligibility.
- [Prysmian](https://www.prysmian.com/) organizes energy and telecom around industries and infrastructure. The US consumer site scales this down to rooms and equipment, using compressed still photography.
