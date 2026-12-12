import { guidePage } from "./editorial.mjs";
import { labs, directory, labPage, anatomy } from "./lab.mjs";
import {
  selectors,
  toolCards,
  toolPage,
  toolLink,
} from "./selection-tools.mjs";
import { metadata } from "./seo.mjs";
import { copperOhms } from "./projects.mjs";
import {
  cpSync,
  copyFileSync,
  writeFileSync,
  createWriteStream,
  rmSync,
} from "node:fs";
import PDFDocument from "pdfkit";
import { cables, guides } from "./catalog.mjs";

rmSync("dist", { recursive: true, force: true });
cpSync("assets", "dist", { recursive: true });
copyFileSync(
  "node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  "dist/font.woff2",
);
copyFileSync(
  "node_modules/@fontsource-variable/manrope/LICENSE",
  "dist/font-license.txt",
);
const url = "https://telaros.co";
const amazon = "https://www.amazon.com/s?k=TELAROS";
const pages = [];
const brand =
  '<a class="brand" href="/"><img src="/icon.svg" alt="">TELAROS</a>';
const arrow = '<span aria-hidden="true" class="diagonal">→</span>';
const shop = `<a class="shop" href="${amazon}" target="_blank" rel="noopener">Shop on Amazon ${arrow}</a>`;
const search =
  '<button aria-label="Search" data-open="search"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button>';
const bulk = '<button data-open="bulk">Bulk inquiry</button>';
import { projects } from "./projects.mjs";
import {
  nav,
  utility,
  saved,
  footer,
  library,
  hero,
  catalog,
  academy,
  story,
  tools,
  scene,
  comparison,
  standards,
  finder,
  project,
  support,
  join,
} from "./sections.mjs";
writeFileSync(
  "dist/data.js",
  "const projects = " +
    JSON.stringify(projects) +
    ";const families = " +
    JSON.stringify(cables) +
    ";const copperOhms=" +
    JSON.stringify(copperOhms) +
    ";const requests=" +
    JSON.stringify(labs.map((l) => l.request)) +
    ";",
);
const results = [
  ...library,
  ["cable-lab", "Cable Lab", "construction verification field worksheet"],
  ...labs.map((lab, i) => [
    "lab-" + cables[i].id,
    lab.title,
    lab.check + " " + lab.parts.map((p) => p[2]).join(" "),
  ]),
  ["tools", "Cable tools", "calculators and selectors"],
  ...selectors.map((s) => [s.id, s.title, s.description]),
  ...projects.map((p, i) => [
    "setup-" + cables[i].id,
    p.title,
    p.path.join(" "),
  ]),
  ...projects.flatMap((p, i) =>
    p.options.map(([name, use, spec, ends], k) => [
      cables[i].id + "#choice-" + k,
      name,
      [use, spec, ends].join(" "),
    ]),
  ),
  ...cables.map((c) => [
    c.id,
    c.name,
    c.scene + " " + c.type + " " + c.standard,
  ]),
  ...guides.map(([i, id, title]) => [id, title, cables[i].name]),
];
const dialogs = `
<dialog id="search" aria-label="Search TELAROS"><button class="close" aria-label="Close">×</button><h2>Search TELAROS</h2>
<input type="search" placeholder="Try Cat6, gaming or speaker wire" aria-label="Search cables and guides">
<div id="resultCount" role="status"></div><div id="results">${results.map(([id, label, keys]) => `<a href="/${id}" data-keys="${keys}">${label} ${arrow}</a>`).join("")}</div><p hidden>No matches. Try a connector or application.</p></dialog>
<dialog id="bulk" aria-label="Bulk inquiry"><button class="close" aria-label="Close">×</button><h2>Bulk inquiry</h2><p>Prepare a request to share with the seller through Amazon’s “Ask a question” option.</p>
<form><label>Cable family<select>${cables.map((c) => `<option>${c.name}</option>`).join("")}</select></label>
<label>Quantity<input required type="number" min="1" max="999999" value="50"></label>
<label>Length, specifications and delivery needs<textarea required maxlength="900"></textarea></label>
<button class="cta">Prepare request →</button></form><div hidden id="draft"><textarea readonly aria-label="Inquiry draft"></textarea><button class="cta" id="copy">Copy request</button> <a href="${amazon}" target="_blank" rel="noopener">Find seller <span class="diagonal">→</span></a></div></dialog>`;
function page(id, title, description, body) {
  const { path, indexable, head, crumb } = metadata(id, title, description);
  if (indexable) pages.push(path);
  writeFileSync(
    "dist/" + id + ".html",
    `<!doctype html><html lang="en-US"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">${head}
<script defer src="/events.js"></script><link rel="icon" href="/icon.svg">
<link rel="preload" href="/font.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css"><script defer src="/data.js"></script><script defer src="/site.js"></script>${body.includes('class="anatomy"') ? '<script defer src="/lab.js"></script>' : ""}</head>
<body data-page="${id}"><a class="skip" href="#content">Skip to content</a>${utility}<header><div class="wrap bar">${brand}${nav}<div class="actions">${search}${saved}${shop}<button id="menu" aria-expanded="false" aria-label="Menu">☰</button></div></div></header>
<main id="content" tabindex="-1">${crumb}${body}</main><footer><div class="wrap"><div class="bar">${brand}<div class="foot-actions">${bulk}<button id="top" aria-label="Back to top">↑</button></div></div>${footer}
<p>© 2026 TELAROS &nbsp; / &nbsp; United States &nbsp; · &nbsp; Shipping, free delivery eligibility and returns vary by Amazon listing and destination.</p></div></footer>${dialogs}</body></html>`,
  );
}
page(
  "index",
  "Wire & Cable for Home, Work and Entertainment",
  "Choose cables by connector and application. Compare performance and plan your installation.",
  hero + catalog + anatomy(0, true) + academy(false) + story + tools,
);
for (const [i, [id, title, description]] of library.entries())
  page(id, title, description, [finder, project, standards, support][i]);
projects.forEach((p, i) =>
  page("setup-" + cables[i].id, p.title, p.problem, scene(i)),
);
page(
  "tools",
  "Cable calculators & compatibility tools",
  "Check speaker wire gauge, network length, HDMI modes and analog audio connections.",
  `<section class="wrap section"><div class="kicker">Planning & installation</div><h1>Cable tools</h1>${toolCards()}</section>`,
);
selectors.forEach((s, i) => page(s.id, s.title, s.description, toolPage(s, i)));
page(
  "academy",
  "Cable Academy",
  "Practical guides for choosing, routing and troubleshooting cables.",
  academy(true),
);
for (const [i, id, title, ...paragraphs] of guides) {
  page(id, title, paragraphs[0], guidePage(i, id, title, paragraphs));
}
for (const [i, c] of cables.entries()) {
  const initial = [1, 2, 0, 0][i];
  const [, use, spec, ends, check] = projects[i].options[initial];
  const rows = [
    ["Example", c.type],
    ["Application", c.scene],
    ["Connection", c.ends],
    ["Reference", c.spec],
    ["Check before buying", c.check],
    ["Certification", "Pending model verification"],
  ];
  const pdf = new PDFDocument({ margin: 54 });
  pdf.pipe(createWriteStream("dist/" + c.id + ".pdf"));
  pdf
    .fillColor("#ce4107")
    .fontSize(18)
    .text("TELAROS   /   SELECTION GUIDE")
    .moveDown()
    .fillColor("#181818")
    .fontSize(28)
    .text(c.type)
    .moveDown()
    .fontSize(13)
    .text(c.text)
    .moveDown();
  for (const [label, value] of rows)
    pdf
      .font("Helvetica-Bold")
      .text(label)
      .font("Helvetica")
      .text(value)
      .moveDown();
  pdf
    .text(c.compare)
    .moveDown()
    .text(
      "Family reference only. Confirm the exact model and ratings before purchase.",
    )
    .moveDown()
    .text(url + "/" + c.id);
  pdf
    .addPage()
    .font("Helvetica-Bold")
    .fontSize(22)
    .text("TELAROS / " + c.name)
    .moveDown();
  for (const [t, use, spec, ends, check] of projects[i].options) {
    pdf
      .font("Helvetica-Bold")
      .fontSize(15)
      .text(t)
      .font("Helvetica")
      .fontSize(12)
      .text(
        [use, spec, ends]
          .join(" | ")
          .replaceAll("Ω", "ohm")
          .replaceAll("→", "to"),
      )
      .text(check)
      .moveDown();
  }
  pdf
    .text(projects[i].evidence)
    .moveDown()
    .text(
      "Route length: __________    Quantity: __________    Model: __________",
    );
  pdf.end();
  page(
    c.id,
    c.name,
    c.text,
    `<section class="wrap detail section" data-family="${i}"><div class="gallery"><button class="enlarge" aria-label="Enlarge product image"><img src="/p${i}.webp" alt="${c.name} example"><span aria-hidden="true">＋</span></button>
<div>${join(["p" + i, "room" + i, labs[i].image], (image, k) => `<button aria-pressed="${!k}"><img src="/${image}.webp" alt="${["Connector", "Application", "Construction"][k]} view"></button>`)}</div><small>Illustrative images · Family reference</small></div>
<dialog id="viewer" aria-label="Product images"><button class="close" aria-label="Close">×</button><img alt=""><div><button aria-label="Previous image">←</button><span aria-live="polite"></span><button aria-label="Next image">→</button></div></dialog>
<div><a href="/#catalog">← Products</a><h1>${c.name}</h1><p>${c.text}</p>
<label>Reference configuration<select id="configuration">${join(projects[i].options, ([t], k) => `<option value="${k}" ${k === initial ? "selected" : ""}>${t}</option>`)}</select></label>
<a href="#compare">Compare 3 configurations ↓</a>
<dl aria-live="polite">${join(
      [
        ["Best for", use],
        ["Connection", ends],
        ["Reference", spec],
        ["Check before buying", check],
        ["Certification", "Verify exact model and length"],
      ],
      ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`,
    )}</dl>
<div class="links"><a class="cta" id="size" href="/finder?type=${i}&option=${initial}">Set length & quantity →</a><a id="buy" href="${amazon}+${encodeURIComponent(c.name)}">Search Amazon US <span class="diagonal">→</span></a></div>
<div class="links"><a href="/${c.id}.pdf" download>Reference PDF ↓</a><a href="/standards#${c.id}">Verification guide →</a>${bulk}</div></div></section>
 <div class="wrap labLinks">${toolLink(i)}<a class="tool-link" href="/lab-${c.id}">${labs[i].title} →</a></div>${comparison(i)}<section class="wrap section"><a href="/setup-${c.id}">${projects[i].title} →</a><h2>Related guides</h2>${guides
   .filter((g) => g[0] === i)
   .map(([, id, title]) => `<a class="row" href="/${id}">${title}${arrow}</a>`)
   .join("")}</section>`,
  );
}
page(
  "cable-lab",
  "Cable Lab | Construction and field checks",
  "Explore four cable constructions, interpret test reports and download your own inspection worksheet.",
  directory,
);
labs.forEach((l, i) =>
  page("lab-" + cables[i].id, l.title, l.lead, labPage(i)),
);
page(
  "about",
  "About TELAROS",
  "Wire and cable selection for US homes and workspaces.",
  `<section class="feature"><img src="/studio.webp" alt="Connecting an Ethernet patch cord in a home studio"><div class="wrap"><div class="kicker">About TELAROS</div><h1>From one end<br>to the other.</h1><p>Wire and cable for the rooms where you work, listen and play.</p></div></section>
  <section class="wrap reference"><div><h2>It starts with the room.</h2><p>Behind a wall-mounted TV, the space for a plug can matter as much as the bandwidth on the box. Across a listening room, an extra ten feet of speaker wire can change which gauge makes sense.</p><p>At TELAROS we start with those constraints. Our guides connect the equipment you own to the distances, connectors and ratings that shape a purchase.</p><a href="/finder">Plan a connection →</a></div>
  <div><h2>What we publish</h2><p>Our reference designs describe cable families. The exact model, length and supporting documents determine the ratings you can rely on. Cable Lab shows how to check them.</p><a href="/cable-lab">Inside Cable Lab →</a><a href="/standards">Documentation guide →</a><a href="/support">Buying through Amazon US →</a></div></section>`,
);
page(
  "404",
  "Page not found",
  "Return to the cable catalog.",
  '<section class="feature"><img src="/hero1.webp" alt=""><div class="wrap"><div class="kicker">Error 404</div><h1>Page not found</h1><p>Find a cable by device or browse the catalog.</p><div class="links"><a class="cta" href="/finder">Find my cable →</a><a href="/#catalog">Browse products</a></div></div></section>',
);
writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages.map((p) => "<url><loc>" + url + p + "</loc></url>").join("") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + url + "/sitemap.xml",
);
