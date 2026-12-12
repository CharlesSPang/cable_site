import { editorial } from "./editorial.mjs";
import { toolLink } from "./selection-tools.mjs";
import { cables, guides } from "./catalog.mjs";
import { projects } from "./projects.mjs";
export const join = (items, render) => items.map(render).join("");
const link = (path, text) => `<a href="/${path}">${text} <span>→</span></a>`;
const picture = (id, alt = "") =>
  `<img loading="lazy" src="/${id}.webp" alt="${alt}">`;
export const library = [
  ["finder", "Cable finder", "Select a device, signal and route length"],
  ["project", "Project list", "Compare saved choices and export a request"],
  [
    "standards",
    "Standards & downloads",
    "Jacket markings, certificates and reference sheets",
  ],
  [
    "support",
    "Buying & support",
    "Amazon US orders, returns and bulk purchases",
  ],
];
const groups = [
  [
    "Products",
    cables.map((c) => [c.id, c.name]).concat([["finder", "Find my cable"]]),
  ],
  ["Applications", projects.map((p, i) => ["setup-" + cables[i].id, p.title])],
  [
    "Resources",
    [
      ["cable-lab", "Cable Lab"],
      ["tools", "Cable tools"],
      ["academy", "Cable Academy"],
      ...library.map(([id, name]) => [id, name]),
    ],
  ],
];
export const nav = `<nav id="primary" aria-label="Main">${join(groups, ([title, items]) => `<details><summary>${title}</summary><div>${join(items, ([path, text]) => link(path, text))}</div></details>`)}<a href="/about">About</a><a class="menu-shop" href="https://www.amazon.com/s?k=TELAROS">Shop on Amazon ↗</a></nav>`;
export const footer = `<div class="directory">${join(
  [
    ...groups,
    [
      "Company",
      [
        ["about", "About TELAROS"],
        ["support", "Where to buy"],
        ["support#privacy", "Privacy"],
      ],
    ],
  ],
  ([t, items]) =>
    `<details open><summary>${t}</summary>${join(items, ([id, title]) => `<a href="/${id}">${title}</a>`)}</details>`,
)}</div>`;
export const utility =
  '<div class="utility"><div class="wrap"><span>United States &nbsp; / &nbsp; English</span><a href="/standards">Technical documents</a><a href="/support">Support</a><button data-open="bulk">Bulk inquiry →</button></div></div>';
export const saved =
  '<a class="saved" href="/project" aria-label="Project list"><svg width="20" height="22" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 2h14v18l-7-5-7 5Z"/></svg><sup>0</sup></a>';
export const hero = `<section class="hero" aria-label="Featured applications">
${join(
  [
    [
      "cover",
      "Wire & cable solutions",
      "The right cable.",
      "Every time.",
      "From a faster home network to a better listening room, find the right connection for your setup.",
      "finder",
      "Find my cable",
    ],
    [
      "room1",
      "Home cinema",
      "See the whole",
      "picture.",
      "Trace your 4K signal from the console to the screen and check every port along the way.",
      "setup-hdmi",
      "Plan my setup",
    ],
    [
      "room2",
      "Analog audio",
      "Stay close to",
      "the music.",
      "Match the signal from your turntable to your amplifier and track down noise in the listening room.",
      "setup-rca",
      "Explore stereo",
    ],
  ],
  (
    [image, label, a, b, text, to, action],
    i,
  ) => `<div class="slide" ${i ? "hidden" : ""}>
<img class="visual" src="/${image}.webp" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
<div class="wrap content"><div class="kicker">${label}</div><${i ? "h2" : "h1"} class="headline">${a} <br>${b.slice(0, -1)}<b>.</b></${i ? "h2" : "h1"}><p>${text}</p><div class="links"><a class="cta" href="/${to}">${action} <span>→</span></a><a href="#catalog">Browse products</a></div></div></div>`,
)}
<div class="wrap control"><div class="steps">${join(["Connectivity", "Home cinema", "Analog audio"], (t, i) => `<button aria-label="${t}" aria-pressed="${!i}">0${i + 1} <span>${t}</span></button>`)}</div>
<div class="rounds"><button aria-label="Previous slide">←</button><button aria-label="Next slide">→</button></div></div></section>`;
export const catalog = `<section class="wrap section" id="catalog"><div class="heading"><h2>Explore cables</h2>
<div class="tabs">${join(["Category", "Application", "Standards"], (t, i) => `<button data-tab="${i}" aria-pressed="${!i}">${t}</button>`)}</div></div>
${join(
  ["family", "scene", "verification"],
  (mode, m) =>
    `<div class="cards ${mode}" data-panel="${m}" ${m ? "hidden" : ""}>${join(
      cables,
      (c, i) => {
        const p = projects[i];
        return `<a href="/${[c.id, "setup-" + c.id, "standards#" + c.id][m]}">${picture((m === 1 ? "room" : "p") + i)}<div><strong>${[c.name, p.title, p.mark][m]}</strong><span>→</span></div><p>${[p.options.map((x) => x[0].replace(/ patch| copper| HDMI/g, "")).join(" · "), p.problem, p.evidence.split(". ")[0] + "."][m]}</p></a>`;
      },
    )}</div>`,
)}
</section>`;
export const story = `<section class="feature copper">${picture("copper", "Copper speaker wire")}<div class="wrap"><div class="kicker">Speaker wire calculator</div><h2>12, 14 or 16 AWG?</h2><p>Compare copper wire resistance for your speaker impedance and the distance across your room.</p><div class="links"><a class="cta" href="/speaker-wire-gauge-calculator">Calculate wire gauge →</a><a href="/tools">All cable tools</a></div></div></section>`;
export function lessons(items) {
  return `<div class="lessons">${join(items, ([i, id, title, lead]) => `<a data-topic="${i}" href="/${id}">${picture(editorial[id][0])}<small>${cables[i].name}</small><h3>${title}</h3><p>${lead}</p><strong>Read guide →</strong></a>`)}</div>`;
}
export function academy(all) {
  const controls = all
    ? `<div class="kicker">Buying & installation guides</div><h1>Cable Academy</h1><div class="topics">${join(["All guides", ...cables.map((c) => c.name)], (t, i) => `<button data-filter="${i - 1}" aria-pressed="${!i}">${t}</button>`)}</div>`
    : `<div class="heading"><h2>Cable Academy</h2>${link("academy", "All guides")}</div>`;
  return `<section class="wrap section">${controls}${lessons(all ? guides : guides.filter((_, i) => [0, 3, 7].includes(i)))}</section>`;
}
export const tools = `<section class="tools"><div class="wrap">${join(
  library.filter(([id]) => id !== "project"),
  ([id, t, d]) => `<a href="/${id}"><strong>${t} →</strong><p>${d}</p></a>`,
)}</div></section>`;
export function scene(i) {
  const p = projects[i],
    c = cables[i];
  return `<section class="feature">${picture("room" + i)}<div class="wrap"><div class="kicker">Applications / ${c.scene}</div><h1>${p.title}</h1><p>${p.problem}</p></div></section>
 <div class="wrap route">${join(p.path, (t) => `<strong>${t}</strong>`)}</div>
 <div class="wrap layout"><div><h2>Check the signal path</h2>${join(p.steps, (step, k) => `<div class="check"><b>0${k + 1}</b><p>${step}</p></div>`)}</div>
 <aside><small>Connection guide</small><h3>${c.name}</h3><p>${c.compare}</p><a class="cta" href="/finder?type=${i}">Size my cable →</a>${link(c.id, "Compare options")}${toolLink(i)}</aside></div>
 <section class="wrap section"><h2>Recommended reading</h2>${lessons(guides.filter((g) => g[0] === i))}</section>`;
}
export function comparison(i) {
  const p = projects[i],
    c = cables[i];
  return `<section class="wrap specs" id="compare"><div class="kicker">Selection reference</div><h2>Compare ${c.name.toLowerCase()}</h2><p>${i === 3 ? "Nominal copper conductor resistance at 20 °C, one way. Stranding and temperature can change actual values." : "Reference configurations. Verify performance and availability for the exact listing."}</p>
 <div class="variants">${join(p.options, ([t, use, spec, ends, check], k) => `<div id="choice-${k}"><small>${use}</small><h3>${t}</h3><strong>${spec}</strong><p>${ends}</p><p>${check}</p><a href="/finder?type=${i}&option=${k}">Set length & quantity →</a></div>`)}</div></section>`;
}
export const standards = `<section class="wrap section"><div class="kicker">Technical library</div><h1>Standards & downloads</h1><p>These family guides explain what to request from the seller. Model-specific certificates must match the item and length you buy.</p>
${join(projects, (p, i) => `<div class="standard" id="${cables[i].id}"><div class="doc-title"><img src="/p${i}.webp" alt="" loading="lazy"><h2>${p.mark}</h2></div><div><p>${p.evidence}</p><div class="links"><a download href="/${cables[i].id}.pdf">${cables[i].name} PDF ↓</a>${cables[i].source ? `<a href="${cables[i].source}">Official resource →</a>` : link("aux-to-rca", "Compatibility guide")}</div>${link(cables[i].id + "#compare", "Compare configurations")}</div></div>`)}</section>`;
export const finder = `<section class="wrap section"><div class="kicker">Planning tools</div><h1>Cable finder</h1><div class="layout">
<form id="finder"><label>1. What are you connecting?<select name="family">${join(projects, (p, i) => `<option value="${i}">${p.path[0]} to ${p.path[2]}</option>`)}</select></label>
<label>2. Which setup matches yours?<select name="variant"></select></label>
<fieldset><legend>3. Measure the route</legend><p>Follow corners and vertical drops. Enter the one-way distance per cable.</p>
<div class="pair"><label>Distance<input name="distance" type="number" value="6" min="0.1" max="10000" step="0.1" required></label><label>Unit<select name="unit"><option value="ft">Feet</option><option value="m">Meters</option></select></label></div>
<div class="pair"><label>Extra length (%)<input name="extra" type="number" value="10" min="0" max="100" required></label><label>Cable count<input name="count" type="number" value="1" min="1" max="9999" required></label></div></fieldset></form>
<aside><small>Selection reference</small><img id="matchImage" alt="" src="/p0.webp"><div id="match" aria-live="polite"></div><button form="finder" class="cta">Add to project +</button><a href="/project">View project list →</a><p role="status"></p></aside></div></section>`;
export const project = `<section class="wrap section"><div class="kicker">Planning tools</div><h1>Project list</h1><p>Saved in this browser. Lengths include your allowance. Confirm stock lengths and model numbers with the seller.</p><strong id="totals" hidden></strong><div id="items"></div><p role="status"></p><div class="links"><a href="/finder">Add another cable →</a><button id="export">Download CSV ↓</button><button class="cta" id="quote">Prepare bulk inquiry →</button></div></section>`;
export const support = `<article><div class="kicker">Customer support</div><h1>Buying through Amazon US</h1><div class="topics"><a href="#orders">Orders & returns</a><a href="#volume">Bulk pricing</a><a href="#privacy">Privacy</a></div><h3>Find an exact match</h3><p>Check the brand, connectors, length, quantity and seller on the product page. Use the selected variant’s delivery estimate and return terms for your ZIP code. Search results can include other brands.</p><a class="cta" href="https://www.amazon.com/s?k=TELAROS">Search Amazon US →</a>
<h3 id="orders">Orders, returns & replacements</h3><p>Open Your Orders, select the item and choose the available return or support option. For a connection issue, include both device models, the ports used and what happened with a known-good cable.</p><a href="https://www.amazon.com/gp/your-account/order-history">Go to Your Orders →</a>
<h3 id="volume">Bulk pricing and documentation</h3><p>Build a list by cable type and length. Copy the request and send it via the seller profile’s Ask a Question link. Include any required listing or test report.</p>${link("project", "Open project list")}
<h3 id="privacy">Privacy</h3><p>Search and calculations run on your device. Campaign labels are kept for this tab’s session to identify which link brought you here. Project selections are stored in this browser until you remove them or clear site data. Inquiry drafts stay on the page until you share them. Cloudflare processes web requests for delivery and security. Amazon handles orders and seller messages under its own privacy terms.</p></article>`;
