const pins = all(".plate button");
const parts = all(".parts details");
function highlight(index) {
  parts.forEach((part, k) => {
    part.open = k === index;
    pins[k].setAttribute("aria-pressed", k === index);
  });
  track("anatomy_inspect", { part: index + 1 });
}
parts.forEach((part, i) => {
  part.querySelector("summary").onclick = (e) => {
    e.preventDefault();
    highlight(i);
  };
  pins[i].onclick = () => highlight(i);
});
const sheet = one("#worksheet");
if (sheet) {
  const boxes = all(".protocol input");
  const controls = all(".measure input,.measure select");
  const reading = one("#reading");
  function calculate() {
    if (!controls.every((field) => field.checkValidity()))
      return t("Enter the values above to calculate a result.");
    if (controls.length === 2) {
      const margin = controls[0].valueAsNumber - controls[1].valueAsNumber;
      return `${margin.toFixed(2)} ${t("dB margin ·")} ${margin < 0 ? t("Above the loss limit") : t("Within the loss limit")} ${t("for this reading only. Margin = maximum − measured.")}`;
    }
    const [gauge, dcr, unit] = controls;
    const nominal = copperOhms[gauge.selectedIndex];
    const normalized =
      dcr.valueAsNumber * (unit.selectedIndex === 1 ? 0.3048 : 1);
    const difference = (normalized / nominal - 1) * 100;
    return `${normalized.toFixed(3)} Ω / 1,000 ft · ${difference > 0 ? "+" : ""}${difference.toFixed(1)}% ${t("vs. nominal copper at")} ${nominal} Ω / 1,000 ft. ${t("Resistance alone cannot establish conductor material.")}`;
  }
  function refresh() {
    if (reading) reading.textContent = calculate();
    one(".protocol [role=status]").textContent =
      boxes.filter((box) => box.checked).length +
      " / " +
      boxes.length +
      t(" steps recorded");
  }
  sheet.oninput = refresh;
  refresh();
  function reportText() {
    const lines = [
      t("TELAROS Cable Lab · Personal worksheet"),
      one("h1").textContent,
      new Date().toISOString(),
      location.origin + location.pathname,
      "",
      ...controls.map(
        (c) => c.labels[0].firstChild.textContent + ": " + (c.value || "—"),
      ),
      reading?.textContent || "",
      "",
      ...boxes.map(
        (c) => (c.checked ? "[x] " : "[ ] ") + c.labels[0].innerText,
      ),
      "",
      one("#notes").value,
      "",
      t("User-entered observations. No product certification is implied."),
    ];
    return lines.join("\r\n");
  }
  window.addEventListener("beforeprint", () => {
    one("#paper").textContent = reportText();
  });
  one("#printSheet").onclick = () => window.print();
  one("#report").onclick = () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([reportText()], { type: "text/plain;charset=utf-8" }),
    );
    link.download =
      "TELAROS-" + families[Number(family.dataset.family)].id + "-check.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    track("worksheet_download");
  };
}
