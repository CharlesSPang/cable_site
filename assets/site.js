const one = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const menu = one("#menu");
menu.onclick = () =>
  menu.setAttribute("aria-expanded", one("header").classList.toggle("open"));
one("header nav").onclick = (e) => {
  if (!e.target.closest("a")) return;
  if (menu.getAttribute("aria-expanded") === "true") menu.click();
};
for (const trigger of all("[data-open]")) {
  trigger.onclick = () => {
    const dialog = document.getElementById(trigger.dataset.open);
    dialog.showModal();
    dialog.querySelector("input,select").focus();
  };
}
for (const dialog of all("dialog")) {
  dialog.querySelector(".close").onclick = () => dialog.close();
}
one("#search input").oninput = (event) => {
  const terms = event.target.value.toLowerCase().trim().split(/\s+/);
  for (const item of all("[data-keys]")) {
    const content = (item.dataset.keys + " " + item.textContent).toLowerCase();
    item.hidden = !terms.every((word) => content.includes(word));
  }
  one("#search p").hidden = !!one("[data-keys]:not([hidden])");
};
const form = one("#bulk form");
const family = one("[data-family]");
if (family)
  form.querySelector("select").selectedIndex = Number(family.dataset.family);
form.oninput = () => (one("#draft").hidden = true);
form.onsubmit = (event) => {
  event.preventDefault();
  const [type, quantity, details] = form.elements;
  one("#draft textarea").value =
    "Please quote " +
    quantity.value +
    " units of " +
    type.value +
    ". " +
    details.value +
    " Please include model, volume pricing, documentation and delivery estimate.";
  track("inquiry_prepared");
  one("#copy").textContent = "Copy request";
  one("#draft").hidden = false;
  one("#draft").scrollIntoView({ block: "nearest" });
};
one("#copy").onclick = async (event) => {
  const draft = one("#draft textarea");
  try {
    await navigator.clipboard.writeText(draft.value);
    event.target.textContent = "Copied";
  } catch {
    draft.select();
    event.target.textContent = "Select and copy text";
  }
};
if (one(".hero")) {
  let current = 0;
  const slides = all(".slide");
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      all(".steps button")[i].setAttribute("aria-pressed", i === current);
    });
  }
  all(".steps button").forEach((button, i) => (button.onclick = () => show(i)));
  all(".rounds button").forEach(
    (button, i) => (button.onclick = () => show(current + (i ? 1 : -1))),
  );
  let start;
  one(".hero").ontouchstart = (e) => (start = e.touches[0].clientX);
  one(".hero").ontouchend = (e) => {
    const delta = e.changedTouches[0].clientX - start;
    if (Math.abs(delta) > 70) show(current + (delta < 0 ? 1 : -1));
  };
  function filter(index) {
    all("[data-tab]").forEach((b, i) =>
      b.setAttribute("aria-pressed", i === index),
    );
    all("[data-panel]").forEach((panel, i) => (panel.hidden = i !== index));
  }
  all("[data-tab]").forEach((button, i) => (button.onclick = () => filter(i)));
  if (location.search === "?by=scene") filter(1);
}
function closeMenus(except) {
  all("nav details").forEach((item) => {
    if (item !== except) item.open = false;
  });
}
document.addEventListener("click", (e) =>
  closeMenus(e.target.closest("details")),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMenus();
    if (menu.getAttribute("aria-expanded") === "true") menu.click();
  }
});
if (one("#topic"))
  one("#topic").onchange = (e) => {
    all("[data-topic]").forEach(
      (el) =>
        (el.hidden = !!e.target.value && el.dataset.topic !== e.target.value),
    );
  };

const storageKey = "telaros-project-v1";
function readList() {
  try {
    const items = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return items.filter(
      ({ family, variant, feet, count }) =>
        Number.isInteger(family) &&
        Number.isInteger(variant) &&
        projects[family]?.options[variant] &&
        Number.isFinite(feet) &&
        feet > 0 &&
        Number.isInteger(count) &&
        count > 0,
    );
  } catch {
    return [];
  }
}
function storeList(items) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
    updateCount();
    return true;
  } catch {
    one("[role=status]").textContent =
      "Browser storage is unavailable. Allow site storage to save your project.";
    return false;
  }
}
function updateCount() {
  one(".saved sup").textContent = readList().length;
}
updateCount();
window.addEventListener("pageshow", () => {
  updateCount();
  if (one("#items")) renderProject();
});
window.addEventListener("storage", () => {
  updateCount();
  if (one("#items")) renderProject();
});
const finder = one("#finder");
if (finder) {
  const { family, variant, distance, unit, extra, count } = finder.elements;
  const query = new URLSearchParams(location.search);
  const requestedFeet = Number(query.get("feet"));
  if (
    requestedFeet >= 1 &&
    requestedFeet <= 1000 &&
    Number.isInteger(requestedFeet * 10)
  ) {
    distance.value = requestedFeet;
    extra.value = 0;
  }
  function variants() {
    const options = projects[family.selectedIndex].options;
    variant.replaceChildren(
      ...options.map(([name, use]) => new Option(use + " — " + name)),
    );
  }
  family.selectedIndex = ["0", "1", "2", "3"].indexOf(query.get("type"));
  if (family.selectedIndex < 0) family.selectedIndex = 0;
  variants();
  variant.selectedIndex = Math.max(
    0,
    ["0", "1", "2"].indexOf(query.get("option")),
  );
  function calculate() {
    const output = one("#match");
    one("[role=status]").textContent = "";
    if (!finder.checkValidity()) {
      output.textContent = "Check the route and quantity fields.";
      return;
    }
    const i = family.selectedIndex,
      k = variant.selectedIndex;
    const [title, , spec, ends, check] = projects[i].options[k];
    const meters =
      distance.valueAsNumber *
      (unit.value === "m" ? 1 : 0.3048) *
      (1 + extra.valueAsNumber / 100);
    const feet = Math.ceil((meters / 0.3048) * 10 - 1e-8) / 10;
    let note = "";
    if (i === 3) {
      const resistance = (copperOhms[k] * 2 * feet) / 1000;
      note =
        "Estimated loop resistance " +
        resistance.toFixed(3) +
        " Ω per run, using twice the cut length and nominal copper resistance at 20 °C. Check actual wire specifications.";
    } else if (i === 0 && feet * 0.3048 > 100) {
      output.textContent =
        "This route exceeds a standard 100 m copper Ethernet channel. Review fiber or intermediate network equipment before choosing a patch cord.";
      return;
    } else if (i === 0 && meters > 10)
      note =
        "For a long link, plan a fixed cable with patch cords at each end. Review total channel limits and stranded cord derating.";
    else if (i === 1 && meters > 5)
      note =
        "Check tested bandwidth at this length and whether an active or directional cable is needed.";
    else if (i === 2 && meters > 5)
      note =
        "Long unbalanced runs can pick up hum. Consider balanced connections if your equipment supports them.";
    output.innerHTML = `<h2>${title}</h2><p>${ends} · ${spec}</p><h3>${feet} ft per run</h3><p>${count.value} ${count.valueAsNumber === 1 ? "run" : "runs"} · ${(feet * count.valueAsNumber).toFixed(1)} ft total · ${(feet * 0.3048 * count.valueAsNumber).toFixed(2)} m</p><p>${check} ${note}</p><a href="/${families[i].id}#compare">Compare alternatives →</a>`;
    return { family: i, variant: k, feet, count: count.valueAsNumber };
  }
  finder.oninput = (e) => {
    if (e.target === family) variants();
    calculate();
  };
  finder.onsubmit = (e) => {
    e.preventDefault();
    const item = calculate();
    if (item && storeList([...readList(), item])) {
      track("project_add", { family: families[item.family].id });
      one("[role=status]").textContent = "Added to project list.";
    }
  };
  calculate();
}
function fields(item) {
  const [name, , spec, ends] = projects[item.family].options[item.variant];
  return [name, spec, ends, item.feet, item.count];
}
function renderProject() {
  const items = readList();
  one("#items").innerHTML =
    items
      .map((item, i) => {
        const [name, spec, ends, feet, count] = fields(item);
        return `<div class="line"><a href="/${families[item.family].id}#choice-${item.variant}">${name}</a><span>${spec}<br>${ends}</span><strong>${feet} ft × ${count}</strong><button data-remove="${i}">Remove</button></div>`;
      })
      .join("") ||
    "<h3>Your project is empty.</h3><p>Use the cable finder to save a length and quantity.</p>";
  one("#quote").hidden = one("#export").hidden = !items.length;
  all("[data-remove]").forEach(
    (button, i) =>
      (button.onclick = () => {
        if (storeList(items.filter((_, j) => j !== i))) renderProject();
      }),
  );
}
if (one("#items")) {
  renderProject();
  one("#export").onclick = () => {
    const rows = [
      ["Cable", "Reference", "Ends", "Feet per run", "Quantity"],
      ...readList().map(fields),
    ];
    const csv = rows
      .map((row) => row.map((cell) => '"' + cell + '"').join(","))
      .join("\r\n");
    const a = document.createElement("a");
    a.download = "TELAROS-project.csv";
    a.href = URL.createObjectURL(
      new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
    );
    a.click();
    track("project_export");
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  one("#quote").onclick = () => {
    const draft = one("#draft");
    form.hidden = true;
    draft.hidden = false;
    track("inquiry_prepared");
    one("#copy").textContent = "Copy request";
    one("#draft textarea").value =
      "Please quote these cable requirements:\n" +
      readList()
        .map(
          (item) =>
            item.count +
            " × " +
            fields(item)[0] +
            ", minimum " +
            item.feet +
            " ft each",
        )
        .join("\n") +
      "\nPlease include model numbers, available lengths, price breaks, test documentation and lead time.";
    one("#bulk").showModal();
    one("#draft textarea").focus();
  };
  one("#bulk").onclose = () => {
    form.hidden = false;
    one("#draft").hidden = true;
  };
}
const configuration = one("#configuration");
if (configuration) {
  const i = Number(family.dataset.family);
  const detail = projects[i];
  const update = () => {
    const k = configuration.selectedIndex;
    const [name, use, spec, ends, check] = detail.options[k];
    one(".detail dl").innerHTML = [
      ["Best for", use],
      ["Connection", ends],
      ["Reference", spec],
      ["Check before buying", check],
      ["Certification", "Verify exact model and length"],
    ]
      .map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`)
      .join("");
    one("#size").href = "/finder?type=" + i + "&option=" + k;
    one("#buy").href =
      "https://www.amazon.com/s?k=" +
      encodeURIComponent(
        "TELAROS " + name + (i === 1 ? " Cable" : " " + families[i].name),
      );
  };
  configuration.onchange = () => {
    update();
    track("configuration_change", {
      option_index: configuration.selectedIndex,
    });
  };
  const choice = location.hash.match(/^#choice-([0-2])$/);
  if (choice) configuration.selectedIndex = Number(choice[1]);
  update();
  all(".gallery button").forEach(
    (button) =>
      (button.onclick = () => {
        const img = button.querySelector("img");
        one(".gallery > img").src = img.src;
        one(".gallery > img").alt = img.alt;
        all(".gallery button").forEach((b) =>
          b.setAttribute("aria-pressed", b === button),
        );
      }),
  );
}
