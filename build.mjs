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
const nav = `<nav><a href="/#catalog">Products</a><a href="/?by=scene#catalog">Applications</a><a href="/academy">Cable Academy</a><a href="/about">About</a></nav>`;
const results = [
  ...cables.map((c) => [
    c.id,
    c.name,
    c.scene + " " + c.type + " " + c.standard,
  ]),
  ...guides.map(([i, id, title]) => [id, title, cables[i].name]),
];
const dialogs = `
<dialog id="search"><button class="close" aria-label="Close">×</button><h2>Search TELAROS</h2>
<input type="search" placeholder="Try Cat6, gaming or speaker wire" aria-label="Search cables and guides">
<div id="results">${results.map(([id, label, keys]) => `<a href="/${id}" data-keys="${keys}">${label} ${arrow}</a>`).join("")}</div><p hidden>No matches. Try a connector or application.</p></dialog>
<dialog id="bulk"><button class="close" aria-label="Close">×</button><h2>Bulk inquiry</h2><p>Prepare a request to share with the seller through Amazon’s “Ask a question” option.</p>
<form><label>Cable family<select>${cables.map((c) => `<option>${c.name}</option>`).join("")}</select></label>
<label>Quantity<input required type="number" min="1" max="999999" value="50"></label>
<label>Length, specifications and delivery needs<textarea required maxlength="900"></textarea></label>
<button class="cta">Prepare request →</button></form><div hidden id="draft"><textarea readonly aria-label="Inquiry draft"></textarea><button class="cta" id="copy">Copy request</button> <a href="${amazon}" target="_blank" rel="noopener">Find seller <span class="diagonal">→</span></a></div></dialog>`;
function page(id, title, description, body) {
  const path = id === "index" ? "/" : "/" + id;
  if (id !== "404") pages.push(path);
  writeFileSync(
    "dist/" + id + ".html",
    `<!doctype html><html lang="en-US"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | TELAROS</title>
<meta name="description" content="${description}"><link rel="canonical" href="${url + path}">
<meta property="og:image" content="${url}/hero0.webp"><link rel="icon" href="/icon.svg">
<link rel="preload" href="/font.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css"><script defer src="/site.js"></script></head>
<body><header><div class="wrap bar">${brand}${nav}<div class="actions">${search}${shop}<button id="menu" aria-expanded="false" aria-label="Menu">☰</button></div></div></header>
<main>${body}</main><footer><div class="wrap"><div class="bar">${brand}${nav}${bulk}</div>
<p>© 2026 TELAROS &nbsp; / &nbsp; United States &nbsp; · &nbsp; Shipping, free delivery eligibility and returns vary by Amazon listing and destination.</p></div></footer>${dialogs}</body></html>`,
  );
}
const slides = [
  [
    "Every detail",
    "connects",
    "Explore Ethernet, HDMI, and audio cables for your home, workspace, and everything in between.",
  ],
  [
    "Every frame",
    "matters",
    "Follow the signal from console to screen. Find the HDMI features your setup needs.",
  ],
  [
    "Hear every",
    "detail",
    "Match your audio source to your amplifier with the right analog connections.",
  ],
];
const hero = `<section class="hero" aria-label="Featured cables">
${slides
  .map(
    (
      [line, end, desc],
      i,
    ) => `<div class="slide" ${i ? "hidden" : ""}><img class="visual" src="/hero${i}.webp" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}><div class="wrap content">
<div class="kicker">${["Precision wire & cable", "Video connections", "Stereo connections"][i]}</div>
<h1>${line}<br>${end}<b>.</b></h1><p>${desc}</p>
<a class="cta" href="${i ? "/" + cables[i].id : "#catalog"}">${i ? "Explore " + cables[i].name : "Explore products"} <span>→</span></a>
</div></div>`,
  )
  .join("")}
<div class="wrap control"><div class="steps">${slides.map((_, i) => `<button aria-label="Slide ${i + 1}" aria-pressed="${!i}">0${i + 1}</button>`).join("")}</div>
<div class="rounds"><button aria-label="Previous slide">←</button><button aria-label="Next slide">→</button></div></div></section>`;
function academy(all) {
  return `<section class="learn"><div class="wrap"><div class="heading"><h2>Cable Academy</h2>${all ? "" : '<a href="/academy">All 10 guides <span class="diagonal">→</span></a>'}</div>
 ${guides
   .filter((_, i) => all || [0, 3, 7].includes(i))
   .map(
     ([i, id, title]) =>
       `<a class="row" href="/${id}"><small>${cables[i].name}</small>${title}${arrow}</a>`,
   )
   .join("")}</div></section>`;
}
page(
  "index",
  "Wire & Cable for Home, Work and Entertainment",
  "Explore network, video and audio cables by connector, application and standard. Read practical setup guides from TELAROS.",
  hero +
    `
<section class="wrap section" id="catalog"><div class="heading"><h2>Find your cable</h2>
<div class="tabs">${["Category", "Application", "Certification"].map((t, i) => `<button data-by="${["name", "scene", "standard"][i]}" aria-pressed="${!i}">${t}</button>`).join("")}</div></div>
<p id="note" hidden>Explore standards and verification checks by family. Certification status is pending for individual models.</p>
<div class="cards">${cables.map((c, i) => `<a href="/${c.id}" data-name="${c.name}" data-scene="${c.scene}" data-standard="${c.standard}"><strong>${c.name}</strong>${arrow}<img src="/p${i}.webp" alt="${c.type}"></a>`).join("")}</div></section>` +
    academy(false) +
    `
<div class="wrap heading section"><h2>Planning a larger project?</h2>${bulk}</div>`,
);
page(
  "academy",
  "Cable Academy",
  "Practical guides for choosing, routing and troubleshooting cables.",
  academy(true),
);
for (const [i, id, title, ...paragraphs] of guides) {
  page(
    id,
    title,
    paragraphs[0],
    `<article data-family="${i}"><a href="/academy">← Cable Academy</a><h1>${title}</h1>${paragraphs.map((p) => `<p>${p}</p>`).join("")}<a class="cta" href="/${cables[i].id}">Explore ${cables[i].name} →</a></article>`,
  );
}
for (const [i, c] of cables.entries()) {
  const rows = [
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
  pdf.end();
  page(
    c.id,
    c.type,
    c.text,
    `<section class="wrap detail section" data-family="${i}"><div><img src="/p${i}.webp" alt="${c.type}"><small>Illustrative image · Family reference</small></div><div>
 <a href="/#catalog">← Products</a><h1>${c.type}</h1><p>${c.text}</p>
 <dl>${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
 <a href="/${c.id}.pdf" download>Download reference PDF ↓</a>
 ${c.source ? `<p><a href="${c.source}">${c.standard} resources <span class="diagonal">→</span></a></p>` : ""}
 <h3>Compare options</h3><p>${c.compare}</p>
 <a class="cta" href="${amazon}+${encodeURIComponent(c.name)}">Search Amazon US <span class="diagonal">→</span></a> ${bulk}</div></section>
 <section class="wrap section"><h2>Related guides</h2>${guides
   .filter((g) => g[0] === i)
   .map(([, id, title]) => `<a class="row" href="/${id}">${title}${arrow}</a>`)
   .join("")}</section>`,
  );
}
page(
  "about",
  "About TELAROS",
  "Wire and cable selection for US homes and workspaces.",
  `<article><div class="kicker">About TELAROS</div><h1>From one end to the other.</h1><p>TELAROS focuses on the cables behind home networks, gaming displays and stereo systems in the United States.</p><p>Start with the ports you have, measure the route between them and check the performance your equipment supports. Our guides walk through each decision, from speaker wire gauge to HDMI bandwidth.</p><h3>Buying through Amazon US</h3><p>Our catalog illustrates cable families. Check the exact product listing for available lengths, verified ratings, pricing, free shipping eligibility and return windows.</p>${shop} ${bulk}</article>`,
);
page(
  "404",
  "Page not found",
  "Return to the cable catalog.",
  '<article><h1>Page not found</h1><a href="/">Back to TELAROS →</a></article>',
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
