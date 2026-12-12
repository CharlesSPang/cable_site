import { cables, guides } from "./catalog.mjs";
import { projects } from "./projects.mjs";
import { toolLink } from "./selection-tools.mjs";

export const editorial = {
  "cat6-vs-cat6a": [
    "guide0",
    "Check port speeds",
    "Plan the complete channel",
    "Test before closing the wall",
  ],
  "flat-or-round": [
    "guide1",
    "Measure the clearance",
    "Check the construction",
    "Account for PoE",
  ],
  "read-jacket": [
    "guide2",
    "Capture the markings",
    "Decode the shielding",
    "Check the environment",
  ],
  "4k-120": [
    "guide3",
    "Find the right input",
    "Verify the cable",
    "Test the full path",
  ],
  earc: ["guide4", "Match the ports", "Start with stereo", "Isolate dropouts"],
  "rca-hum": [
    "guide5",
    "Separate signal and power",
    "Swap channels",
    "Check the source",
  ],
  "aux-to-rca": [
    "guide6",
    "Identify the sockets",
    "Set the volume",
    "Check for digital output",
  ],
  "speaker-gauge": [
    "copper",
    "Measure the circuit",
    "Calculate resistance",
    "Check terminal fit",
  ],
  "in-wall": [
    "room3",
    "Map the installation",
    "Verify the listing",
    "Document the route",
  ],
  polarity: [
    "guide7",
    "Choose a marking",
    "Inspect the terminals",
    "Listen in mono",
  ],
};
export function guidePage(i, id, title, paragraphs) {
  const c = cables[i];
  const [photo, ...steps] = editorial[id];
  const related = guides.filter((g) => g[0] === i && g[1] !== id);
  return `<article class="wrap lesson" data-family="${i}">
 <div class="essay"><div><div class="kicker">${c.name} / Guide</div><h1>${title}</h1><a href="#steps">Read the guide ↓</a></div><img src="/${photo}.webp" alt="" fetchpriority="high"></div>
 <div class="reading-grid" id="steps"><div>${paragraphs.map((p, k) => `<section><small>0${k + 1}</small><h2>${steps[k]}</h2><p>${p}</p></section>`).join("")}</div>
 <aside><small>For your setup</small>${toolLink(i)}<a href="/setup-${c.id}">${projects[i].title} →</a><a class="cta" href="/${c.id}">Explore ${c.name} →</a></aside></div>
 <div class="more"><h2>Keep reading</h2>${related.map(([, path, name]) => `<a class="row" href="/${path}"><img loading="lazy" src="/${editorial[path][0]}.webp" alt="">${name}<span>→</span></a>`).join("")}</div></article>`;
}
