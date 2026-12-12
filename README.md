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

## Languages

The US storefront uses English at the root, Japanese at /ja/, Korean at /ko/ and Simplified Chinese at /zh/. Links carry the chosen language. All versions share one local project list and search Amazon US using the English configuration names.

Edit English source copy and update the matching keys in locales/{ja,ko,zh}.json. Use double-quoted literal calls such as `t("Edit")` for client messages. The build normalizes whitespace and checks translations, internal links, canonical URLs, alternates and sitemap coverage. Keep numeric values, units and HDMI certification names intact. The translations began as machine drafts with editorial revisions and need native technical review.

The PDF fonts are subsets of Noto Sans CJK Regular (SIL OFL 1.1). When translated PDF text adds new characters, regenerate the subsets with fonttools and the Noto Sans CJK Regular collection before building.

```sh
n=0
for lang in ja ko zh; do
  pyftsubset /usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc \
    --font-number=$n --text-file=locales/$lang.json \
    --unicodes=U+0020-007E,U+00B7,U+00D7,U+03A9,U+2192 \
    --output-file=locales/fonts/$lang.otf
  n=$((n+1))
done
```
