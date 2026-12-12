import { cables } from "./catalog.mjs";
import { selectors } from "./selection-tools.mjs";

export const labs = [
  {
    title: "Inside an Ethernet cable",
    image: "hero0",
    lead: "Follow the path from a copper conductor to the outer jacket. Learn what a cable category can tell you and which details need a test report.",
    parts: [
      [
        34,
        20,
        "Conductors",
        "Copper and copper-clad aluminum can look alike at the surface. Ask for the conductor material, gauge and DC resistance before planning power over Ethernet.",
      ],
      [
        48,
        43,
        "Twisted pairs",
        "Twisting helps cancel interference. Keep the pairs twisted close to the termination. A correct pin map can still hide a split pair or poor high-frequency performance.",
      ],
      [
        68,
        57,
        "Foil screen",
        "The foil shown here surrounds the pair bundle. F/UTP uses an overall foil, while U/UTP has no screen. A shielded installation also needs compatible connectors and a bonding plan.",
      ],
      [
        85,
        79,
        "Outer jacket",
        "Look for category, gauge and jacket markings along the cable. Indoor riser, plenum, wet-location and direct-burial requirements are separate checks.",
      ],
    ],
    check: "Read an insertion loss report",
    intro:
      "Compare one measured value with the maximum on the same report. Match the frequency, pair, link type and length. Higher loss leaves less signal at the receiver.",
    steps: [
      "Match the cable ID on the report to the installed link.",
      "Check the test limit and whether it covers a channel, permanent link or patch cord.",
      "Review all pairs and frequencies, including return loss and crosstalk. A single insertion loss margin covers only one reading.",
    ],
    request:
      "Please confirm conductor material, AWG, shielding, jacket rating and provide category test data for this assembly.",
  },
  {
    title: "Inside an HDMI connection",
    image: "hero1",
    lead: "Inspect the plug and strain relief, then isolate the cable, display and receiver when the picture drops out.",
    parts: [
      [
        19,
        26,
        "Type A plug",
        "The metal shell guides the plug. A gold-colored finish reveals nothing about supported bandwidth. Confirm both ports are full-size HDMI before choosing the cable.",
      ],
      [
        42,
        44,
        "Plug housing",
        "Measure the gap between neighboring ports. A wide housing can block another connector even when the metal plug fits.",
      ],
      [
        67,
        60,
        "Strain relief",
        "Leave enough room behind the screen to avoid a hard bend. Check the manufacturer’s minimum bend radius, especially on active optical cables.",
      ],
      [
        88,
        86,
        "Braided sleeve",
        "A textile sleeve protects the outer surface. Look for the official verification label on the package to check the exact model and length.",
      ],
    ],
    check: "Isolate a 4K signal dropout",
    intro:
      "Use the same source, screen input and video mode for every comparison. Change just one item between checks.",
    steps: [
      "Connect the source directly with a known-good cable. Record the active resolution, refresh rate and HDR mode.",
      "Substitute the cable under review. For directional cables, confirm the source and display ends. Repeat the same content.",
      "Test the second cable separately before adding the receiver. If both direct paths work, check pass-through support and the input mode.",
    ],
    request:
      "Please provide the exact HDMI cable designation, plug dimensions, directionality and certification label details for each quoted length.",
  },
  {
    title: "Inside an RCA connector",
    image: "hero2",
    lead: "Identify the signal contact and return path. Trace a noisy stereo channel without guessing which component is at fault.",
    parts: [
      [
        25,
        24,
        "Center pin",
        "The center contact carries the signal. A matching connector shape can carry line audio, phono or digital coaxial signals. Check the labels on both devices.",
      ],
      [
        43,
        34,
        "Outer shell",
        "The outer contact provides the signal return for a typical unbalanced interconnect. A loose fit here can cause crackle or hum.",
      ],
      [
        56,
        48,
        "Channel band",
        "Red normally identifies the right channel. The other plug may be white or black. Follow the same color from source to amplifier.",
      ],
      [
        79,
        73,
        "Cable entry",
        "Grip the barrel when unplugging. A tug on the cord can stress the joint hidden inside. Ask about strain relief and shield construction.",
      ],
    ],
    check: "Trace left or right channel noise",
    intro:
      "Keep the input and volume consistent. Turn the equipment off before moving plugs and start playback at low volume.",
    steps: [
      "Play a mono source and note which speaker has noise. Confirm both ends use compatible line-level ports.",
      "Swap left and right at the amplifier input only. If the noise changes sides, focus on the source and interconnect.",
      "Restore the original channel mapping and substitute a known-good pair. If the noise persists, test a second source before replacing the cable.",
    ],
    request:
      "Please confirm input and output connectors, channel count, maximum barrel diameter, shielding construction and strain relief.",
  },
  {
    title: "Inside speaker wire",
    image: "copper",
    lead: "Compare conductor size, insulation and polarity marks. Check a reel’s published resistance against a copper reference at the same gauge.",
    parts: [
      [
        26,
        22,
        "Copper strands",
        "Stranding improves flexibility. Strand count alone does not establish gauge or material. Check the total conductive area and the published DC resistance.",
      ],
      [
        45,
        42,
        "Insulation",
        "The clear jacket keeps the conductors apart. Its outside diameter includes insulation and cannot be used to infer the conductor gauge.",
      ],
      [
        62,
        63,
        "Polarity stripe",
        "Choose the marked side for positive at both ends and label each run. Match the amplifier and speaker terminals before powering up.",
      ],
      [
        82,
        84,
        "Paired conductors",
        "A 50 ft stereo speaker run uses 50 ft of paired wire per speaker. Current travels out and back, so the loop resistance includes 100 ft of conductor per speaker.",
      ],
    ],
    check: "Compare conductor resistance",
    intro:
      "Enter the supplier’s single-conductor DC resistance at 20 °C. Use the same gauge for both values. A published maximum is a bound, not a measurement of your sample.",
    steps: [
      "Match the reel label, conductor material and AWG to the exact datasheet revision.",
      "Confirm whether the stated value is for one conductor or the complete loop. Use a one-way value for this comparison.",
      "Check the longest route against your amplifier guidance. Temperature, terminations and actual construction can affect resistance.",
    ],
    request:
      "Please confirm conductor metal, gauge, single-conductor DC resistance at 20 °C, reel length and any required in-wall listing.",
  },
];
const tiles = labs
  .map(
    (lab, i) =>
      `<a href="/lab-${cables[i].id}"><img src="/${lab.image}.webp" alt="" loading="lazy"><div><small>${cables[i].name}</small><h3>${lab.title} →</h3><p>${lab.lead}</p></div></a>`,
  )
  .join("");
export const directory = `<section class="wrap section"><div class="kicker">TELAROS</div><h1>Cable Lab</h1><p>Explore the parts of a cable, interpret specifications and record a check for your own setup.</p><div class="toolcards">${tiles}</div></section>`;
export function anatomy(i, preview = false) {
  const lab = labs[i];
  const c = cables[i];
  return `<section class="anatomy" data-family="${i}"><div class="wrap">
 <div class="kicker">TELAROS Cable Lab</div>
 ${preview ? '<div class="heading"><h2>Inside the cable</h2><a href="/cable-lab">Explore all four guides →</a></div>' : `<h1>${lab.title}</h1><p>${lab.lead}</p>`}
 <div class="cutaway"><div class="plate"><img ${preview ? 'loading="lazy"' : 'fetchpriority="high"'} src="/${lab.image}.webp" alt="${c.name} construction illustration">
 ${lab.parts.map(([x, y, label], k) => `<button type="button" style="left:${x}%;top:${y}%" aria-label="Inspect ${label}" aria-pressed="${!k}" aria-controls="part-${k}">${k + 1}</button>`).join("")}</div>
 <div class="parts">${lab.parts.map(([, , name, text], k) => `<details ${k ? "" : "open"}><summary> <span>0${k + 1}</span>${name}</summary><p id="part-${k}">${text}</p></details>`).join("")}
 <a class="cta" href="${preview ? "/lab-ethernet" : "#worksheet"}">${preview ? "Read a test report" : "Start the check"} →</a></div>
 </div><small>Construction illustration · Details vary by model</small></div></section>`;
}
const inputs = [
  '<label>Maximum loss (dB)<input required min="0" max="1000" step="any" type="number" placeholder="Report limit"></label><label>Measured loss (dB)<input required min="0" max="1000" step="any" type="number" placeholder="Same frequency"></label>',
  "",
  "",
  '<label>Gauge<select><option>16 AWG</option><option>14 AWG</option><option>12 AWG</option></select></label><label>Resistance<input placeholder="Datasheet value" type="number" step="any" required min="0.0001" max="10000"></label><label>Unit<select><option>Ω / 1,000 ft</option><option>Ω / km</option></select></label>',
];
export function labPage(i) {
  const c = cables[i],
    lab = labs[i];
  return (
    anatomy(i) +
    `<section class="wrap section worksheet" id="worksheet"><div><div class="kicker">Field worksheet</div><h2>${lab.check}</h2><p>${lab.intro}</p>
 ${inputs[i] ? `<div class="measure">${inputs[i]}</div><output id="reading" aria-live="polite"></output>` : ""}
 <label>Model, test conditions and observations<textarea id="notes" maxlength="1500" placeholder="Record your results here"></textarea></label>
 </div><div class="protocol"><h3>Checks completed</h3>
 ${lab.steps.map((step) => `<label><input type="checkbox"><span>${step}</span></label>`).join("")}
 <p role="status"></p><button id="report" class="cta">Download text ↓</button> <button id="printSheet">Print / Save PDF</button><p>Your entries stay on this page. Download a copy before leaving.</p></div></section><pre id="paper" hidden></pre>
 <section class="tools"><div class="wrap"><a href="/${selectors[i].id}"><strong>${selectors[i].short} →</strong></a><a href="/${c.id}#compare"><strong>Compare options →</strong></a><button data-open="bulk"><strong>Ask for specifications →</strong></button></div></section>`
  );
}
