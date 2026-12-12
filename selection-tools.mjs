import { cables, guides } from "./catalog.mjs";
import { projects } from "./projects.mjs";

export const selectors = [
  {
    id: "ethernet-cable-length",
    title: "Ethernet cable length & speed guide",
    short: "Ethernet run planner",
    description:
      "Check a copper Ethernet route against common channel limits. Compare Cat5e, Cat6 and Cat6A for gigabit or 10 gigabit equipment.",
    inputs: [
      ["Port speed", "1 Gbps", "10 Gbps"],
      ["Total channel length (ft)", 100, 1, 2000],
    ],
    question: "What counts toward the 100 meter limit?",
    answer:
      "Count both patch cords and the fixed cable between them. A common structured cabling layout allows 90 m of permanent link and 10 m of patch cords combined. Thin stranded cords, heat and extra connections can reduce the usable distance.",
    example:
      "A 270 ft fixed run with two 15 ft patch cords totals 300 ft, or 91.44 m. That fits the nominal length budget. For 10GBASE-T, check that the jacks, patch panel and cabling all meet the required category.",
    avoid:
      "A continuity tester catches wiring mistakes. To verify the installed category, ask for a channel certification report that includes insertion loss and crosstalk.",
    source: ["Structured cabling standards", "https://tiaonline.org/"],
    guide: "cat6-vs-cat6a",
  },
  {
    id: "hdmi-cable-for-4k-120hz",
    title: "HDMI cable for 4K at 120 Hz",
    short: "HDMI mode checker",
    description:
      "Choose an HDMI cable for 1080p, 4K/60 or 4K/120. Check TV inputs, receiver pass-through and certification before buying.",
    inputs: [
      ["Target video mode", "4K / 120 Hz", "4K / 60 Hz", "1080p / 60 Hz"],
      [
        "Signal path",
        "Direct to TV",
        "Through an AV receiver",
        "Through a soundbar",
      ],
    ],
    question: "Why does my console still show 60 Hz?",
    answer:
      "Check the TV manual for a 4K/120 input and turn on its enhanced signal mode. Some consoles also require a game with a 120 Hz performance setting. Check the active signal while the game is running.",
    example:
      "If 4K/120 works with the console connected directly but fails through a receiver, try each cable alone on the same TV input. When both work individually, check the receiver’s pass-through settings and port limits.",
    avoid:
      "Match the official label to the exact cable model and length. “8K” on a listing does not establish certification, and a cable cannot add VRR support to a display.",
    source: [
      "HDMI Licensing Administrator — cable verification",
      "https://www.hdmi.org/spec2sub/ultrahdmicables",
    ],
    guide: "4k-120",
  },
  {
    id: "rca-audio-cable-selector",
    title: "RCA audio cable selector",
    short: "Audio port matcher",
    description:
      "Match a turntable, headphone jack, subwoofer or digital output to the correct analog input. Find out when a preamp or DAC is required.",
    inputs: [
      [
        "Source output",
        "Stereo RCA / LINE",
        "3.5 mm headphones",
        "Turntable / PHONO",
        "Optical digital",
        "SUB OUT / LFE",
      ],
      [
        "Destination input",
        "Stereo AUX / LINE",
        "PHONO",
        "Powered subwoofer / LFE",
      ],
    ],
    question: "Why do identical RCA sockets behave differently?",
    answer:
      "The plug shape tells you which connector fits. The label tells you which signal it carries. A phono cartridge, a line output and a digital coaxial source require different input stages.",
    example:
      "A turntable with a built-in preamp set to LINE can feed an amplifier’s AUX input. If the turntable is set to PHONO, use a compatible PHONO input or an external phono preamp before AUX.",
    avoid:
      "Turn down the amplifier before changing sources. A passive splitter cannot decode digital audio or safely sum two active stereo outputs into one input.",
    guide: "aux-to-rca",
  },
  {
    id: "speaker-wire-gauge-calculator",
    title: "Speaker wire gauge calculator",
    short: "Speaker wire calculator",
    description:
      "Compare 12, 14 and 16 AWG copper speaker wire by distance and speaker impedance. See round-trip resistance for each gauge.",
    inputs: [
      ["One-way cable length (ft)", 50, 1, 1000],
      ["Nominal speaker impedance", "8 Ω", "6 Ω", "4 Ω"],
    ],
    question: "How is the gauge recommendation calculated?",
    answer:
      "Double the one-way length, then multiply by the resistance of one foot of copper. Divide that loop resistance by the speaker’s nominal impedance. The calculator highlights the thinnest listed gauge at or below a 5% resistance ratio, a planning preference rather than a code requirement.",
    example:
      "For a 50 ft run, 14 AWG copper has roughly 0.253 Ω of loop resistance at 20 °C. That is 3.16% of 8 Ω and 6.31% of 4 Ω. The same wire makes a bigger difference with a lower impedance load.",
    avoid:
      "This ratio is not a power loss percentage. Speaker impedance varies with frequency. Stranding, connectors and temperature affect resistance. Check the reel’s published DCR and the amplifier manual. Copper-clad aluminum needs its own data.",
    source: [
      "Crutchfield — speaker wire selection",
      "https://www.crutchfield.com/learn/learningcenter/home/speakers_wire.html",
    ],
    guide: "speaker-gauge",
  },
];
const photo = (i) => (i === 3 ? "copper" : "hero" + i);
export function toolCards() {
  return `<div class="toolcards">${selectors.map((s, i) => `<a href="/${s.id}"><img loading="lazy" src="/${photo(i)}.webp" alt=""><div><small>${cables[i].name}</small><h3>${s.short} →</h3><p>${s.description}</p></div></a>`).join("")}</div>`;
}
export function toolLink(i) {
  const s = selectors[i];
  return `<a class="tool-link" href="/${s.id}">${s.short} →</a>`;
}
export function toolPage(s, i) {
  const c = cables[i];
  const guide = guides.find((g) => g[1] === s.guide);
  const inputs = s.inputs
    .map(
      ([label, ...values]) =>
        `<label>${label}${typeof values[0] === "number" ? `<input type="number" value="${values[0]}" min="${values[1]}" max="${values[2]}" step="0.1" required>` : `<select>${values.map((v) => `<option>${v}</option>`).join("")}</select>`}</label>`,
    )
    .join("");
  return `<section class="bench" data-family="${i}"><div class="wrap"><div><div class="kicker">Cable tools / ${c.name}</div><h1>${s.title}</h1><p>${s.description}</p></div><img src="/${photo(i)}.webp" alt="${c.name} detail" fetchpriority="high"></div></section>
 <div class="wrap instrument"><div id="settings"><div class="heading"><h2>Your setup</h2><button type="button" id="resetTool">Reset</button></div>${inputs}</div><div class="reading"><small>Selection guide</small><div id="recommend" aria-live="polite"></div><noscript>Enable JavaScript for a custom result or use the reference table below.</noscript></div></div>
 <div class="wrap reference"><div><h2>${s.question}</h2><p>${s.answer}</p><h3>Worked example</h3><p>${s.example}</p><h3>Before you order</h3><p>${s.avoid}</p>${s.source ? `<a href="${s.source[1]}">${s.source[0]} →</a>` : ""}</div>
 <div><h2>Quick reference</h2>${projects[i].options.map(([t, use, spec]) => `<div class="refrow"><strong>${t}</strong><p>${use} · ${spec}</p></div>`).join("")}<a href="/${c.id}#compare">Compare ${c.name} →</a><a href="/${guide[1]}">${guide[2]} →</a><a href="/tools">All cable tools →</a></div></div><script defer src="/calculator.js"></script>`;
}
