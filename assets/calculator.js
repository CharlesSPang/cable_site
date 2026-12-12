const familyIndex = Number(document.querySelector(".bench").dataset.family);
const [first, second] = document.querySelectorAll(
  "#settings input,#settings select",
);
const panel = document.querySelector("#recommend");
function network() {
  const meters = second.valueAsNumber * 0.3048;
  if (meters > 100)
    return {
      text: t(
        "Above 100 m. Review a fiber link or an intermediate switch with a network installer before ordering cable.",
      ),
    };
  return {
    choice: first.selectedIndex === 1 ? 2 : 1,
    text: `${meters.toFixed(2)} ${t("m total.")} ${first.selectedIndex === 1 ? t("For a new 10 Gbps channel, use Cat6A throughout.") : t("For a new gigabit link, consider Cat6. Keep a working compliant Cat5e link if it meets your needs.")} ${t("Size each patch lead separately from the fixed run.")}`,
  };
}
function video() {
  const choice = 2 - first.selectedIndex;
  const path = [
    t("Verify that both ports support the target mode."),
    t("Check the receiver input and output. Test both HDMI cables separately."),
    t(
      "Confirm the soundbar passes the target mode. If it cannot, connect to the TV directly and check ARC or eARC for audio.",
    ),
  ];
  return {
    choice,
    text:
      path[second.selectedIndex] +
      [
        t(" Verify an Ultra High Speed label for the exact length."),
        t(
          " Check color depth and HDR. Modes over 18 Gbps need a higher bandwidth cable.",
        ),
        t(" Check the source and display both have full-size Type A ports."),
      ][first.selectedIndex],
  };
}
function audio() {
  const source = first.selectedIndex,
    dest = second.selectedIndex;
  if (source === 4 && dest === 2)
    return {
      choice: 2,
      text: t(
        "Use a mono line-level lead from SUB OUT to the powered subwoofer’s LFE input.",
      ),
    };
  if (source === 2 && dest === 1)
    return {
      choice: 0,
      text: t(
        "Match the phono stage to the cartridge type. Check capacitance and the separate ground lead if specified.",
      ),
    };
  if (dest !== 0 || source === 4)
    return {
      text: t(
        "This pairing needs a different input or source. Match LINE to LINE, PHONO to PHONO and SUB OUT to LFE.",
      ),
    };
  if (source === 2)
    return {
      text: t(
        "Add a compatible phono preamp before LINE IN, or set the turntable to LINE if it has a built-in preamp.",
      ),
    };
  if (source === 3)
    return {
      text: t(
        "Use an optical-to-analog DAC with compatible audio format support. Connect its analog outputs to LINE IN.",
      ),
    };
  return {
    choice: source,
    text:
      source === 1
        ? t(
            "Start with the headphone volume low. Connect the left and right plugs to LINE IN.",
          )
        : t("Connect white to left and red to right on the stereo line input."),
  };
}
function speaker() {
  const impedance = parseInt(second.value, 10);
  const rows = copperOhms.map(
    (value) => (value * 2 * first.valueAsNumber) / 1000,
  );
  const choice = rows.findIndex((value) => value / impedance <= 0.05);
  const chart = rows
    .map((value, k) => {
      const ratio = (value / impedance) * 100;
      return `<div class="gauge${choice === k ? " recommended" : ""}"><span>${projects[3].options[k][0]}</span><strong>${value.toFixed(3)} Ω · ${ratio.toFixed(2)}%</strong><meter aria-label="${t("Resistance ratio for")} ${projects[3].options[k][0]}" min="0" max="${Math.max(10, (rows[0] / impedance) * 100)}" value="${ratio}"></meter></div>`;
    })
    .join("");
  return {
    choice,
    text:
      choice < 0
        ? t(
            "All three exceed the 5% planning target. Shorten the run or review a larger conductor.",
          )
        : t(
            "First gauge meeting the 5% resistance target. Check terminal fit.",
          ),
    chart,
  };
}
function updateTool() {
  if (!first.checkValidity() || !second.checkValidity()) {
    const field = first.checkValidity() ? second : first;
    panel.textContent =
      t("Enter a distance from ") +
      field.min +
      t(" to ") +
      field.max +
      t(" ft in increments of 0.1 ft.");
    return;
  }
  const {
    choice,
    text,
    chart = "",
  } = [network, video, audio, speaker][familyIndex]();
  const selected = projects[familyIndex].options[choice];
  const distance = familyIndex === 3 ? "&feet=" + first.valueAsNumber : "";
  panel.innerHTML = `<h2>${selected ? selected[0] : t("Review your setup")}</h2><p>${text}</p>${chart}<div class="links">${selected ? `<a class="cta" href="${localeRoot}/finder?type=${familyIndex}&option=${choice}${distance}">${t("Plan this cable →")}</a>` : ""}<a href="${localeRoot}/setup-${families[familyIndex].id}">${t("Setup guide →")}</a></div>`;
}
document.querySelector("#settings").oninput = updateTool;
updateTool();

document.querySelector("#resetTool").onclick = () => {
  for (const control of [first, second]) {
    if (control.tagName === "SELECT") control.selectedIndex = 0;
    else control.value = control.defaultValue;
  }
  updateTool();
  first.focus({ preventScroll: true });
};
