function t(key) {
  return messages[key] ?? key;
}
const picker = document.querySelector("#locale");
picker.onchange = () => {
  const url = new URL(location.href);
  url.pathname = picker.value + url.pathname.slice(localeRoot.length);
  const variant = document.querySelector("#configuration");
  if (variant && (!url.hash || url.hash.startsWith("#choice-")))
    url.hash = "choice-" + variant.selectedIndex;
  location.assign(url);
};
window.addEventListener("pageshow", () => {
  picker.value = localeRoot;
});
const one = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const menu = one("#menu");
const header = one("header");
const mobile = matchMedia("(max-width:1080px)");
function toggleMenu(open) {
  header.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
  if (!open) closeMenus();
}
menu.onclick = () => {
  const opening = !header.classList.contains("open");
  toggleMenu(opening);
  if (opening) one("nav summary").focus({ preventScroll: true });
};
mobile.onchange = () => toggleMenu(false);
one("header nav").onclick = (e) => {
  if (e.target.closest("a")) toggleMenu(false);
};
document.addEventListener("click", (e) => {
  if (!header.contains(e.target)) toggleMenu(false);
});
header.addEventListener("focusout", (e) => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) toggleMenu(false);
});
for (const link of all("header nav a,footer a")) {
  if (link.pathname === location.pathname)
    link.setAttribute("aria-current", "page");
}
const compact = matchMedia("(max-width:760px)");
function footerLayout() {
  all(".directory details").forEach((el) => (el.open = !compact.matches));
}
compact.onchange = footerLayout;
footerLayout();
one("#top").onclick = () => {
  window.scrollTo(0, 0);
  one("header .brand").focus({ preventScroll: true });
};
for (const trigger of all("[data-open]")) {
  trigger.onclick = () => {
    const dialog = document.getElementById(trigger.dataset.open);
    if (dialog.id === "bulk") {
      const chosen = one("#configuration");
      const type = one("#finder select[name=family]");
      if (chosen)
        form.querySelector("select").selectedIndex = Number(
          family.dataset.family,
        );
      if (type) {
        form.querySelector("select").selectedIndex = type.selectedIndex;
        const planned = finder.dataset.feet;
        if (planned) {
          form.querySelector("input").value = finder.elements.count.value;
          const notes = form.querySelector("textarea");
          if (!notes.value || notes.value === notes.dataset.suggested) {
            notes.value = t("Minimum ") + planned + t(" ft per run.");
            notes.dataset.suggested = notes.value;
          }
        }
      }
      if (chosen || type) one("#draft").hidden = true;
    }
    toggleMenu(false);
    dialog.showModal();
    dialog.querySelector("input,select").focus();
  };
}
for (const dialog of all("dialog")) {
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  });
  dialog.querySelector(".close").onclick = () => dialog.close();
}
const searchBox = one("#search input");
const results = all("[data-keys]");
const normalize = (value) =>
  value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "");
function search() {
  const terms = searchBox.value.trim().split(/\s+/).map(normalize);
  const matches = results.filter((item) => {
    const key = normalize(item.dataset.keys + " " + item.textContent);
    item.hidden = !terms.every((term) => key.includes(term));
    return !item.hidden;
  });
  one("#search p").hidden = matches.length > 0;
  one("#resultCount").textContent =
    matches.length + " " + (matches.length === 1 ? t("result") : t("results"));
  one("#results").scrollTop = 0;
}
searchBox.oninput = search;
search();
one("#search").onkeydown = (e) => {
  if (e.isComposing) return;
  const matches = results.filter((item) => !item.hidden);
  if (e.key === "Enter" && e.target === searchBox) {
    e.preventDefault();
    matches[0]?.click();
  } else if (["ArrowDown", "ArrowUp"].includes(e.key)) {
    e.preventDefault();
    const index = matches.indexOf(document.activeElement);
    const next = e.key === "ArrowDown" ? index + 1 : index - 1;
    (matches[next] || searchBox).focus();
  }
};
one("#results").onclick = (e) => {
  if (e.target.closest("a")) one("#search").close();
};
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !one("dialog[open]") &&
    !e.target.matches("input,textarea,select")
  ) {
    e.preventDefault();
    one("[data-open=search]").click();
  }
});
const form = one("#bulk form");
const family = one("[data-family]");
if (family)
  form.querySelector("select").selectedIndex = Number(family.dataset.family);
form.oninput = () => (one("#draft").hidden = true);
form.onsubmit = (event) => {
  event.preventDefault();
  const [type, quantity, details] = form.elements;
  const i = type.selectedIndex;
  const chosen = one("#configuration");
  const finderType = one("#finder select[name=family]");
  const option =
    chosen && i === Number(family.dataset.family)
      ? chosen.selectedIndex
      : finderType?.selectedIndex === i
        ? one("#finder select[name=variant]").selectedIndex
        : null;
  const selected = projects[i].options[option];
  one("#draft textarea").value =
    t("Please quote these cable requirements") +
    ": " +
    quantity.value +
    " × " +
    (selected ? selected[0] + " (" + selected[3] + ")" : type.value) +
    ". " +
    details.value +
    " " +
    requests[i] +
    t(" Please include model, volume pricing and delivery estimate.");
  track("inquiry_prepared");
  one("#copy").textContent = t("Copy request");
  one("#draft").hidden = false;
  one("#draft").scrollIntoView({ block: "nearest" });
};
one("#copy").onclick = async (event) => {
  const draft = one("#draft textarea");
  try {
    await navigator.clipboard.writeText(draft.value);
    event.target.textContent = t("Copied");
  } catch {
    draft.select();
    event.target.textContent = t("Select and copy text");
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
  onSwipe(one(".hero"), (step) => show(current + step));
  one(".hero").onkeydown = (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  };
  function filter(index) {
    all("[data-tab]").forEach((b, i) =>
      b.setAttribute("aria-pressed", i === index),
    );
    all("[data-panel]").forEach((panel, i) => (panel.hidden = i !== index));
  }
  all("[data-tab]").forEach((button, i) => (button.onclick = () => filter(i)));
  if (new URLSearchParams(location.search).get("by") === "scene") filter(1);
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
    const opened = one("nav details[open] summary");
    if (opened) {
      closeMenus();
      opened.focus();
    } else if (menu.getAttribute("aria-expanded") === "true") {
      toggleMenu(false);
      menu.focus();
    }
  }
});
function onSwipe(element, change) {
  let start;
  element.addEventListener(
    "touchstart",
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  element.addEventListener("touchend", (e) => {
    if (!start) return;
    const end = e.changedTouches[0],
      dx = end.clientX - start.clientX,
      dy = end.clientY - start.clientY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5)
      change(dx < 0 ? 1 : -1);
    start = null;
  });
}
const filters = all("[data-filter]");
function applyFilter(key) {
  filters.forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.filter === key),
  );
  all("[data-topic]").forEach(
    (a) => (a.hidden = key !== "-1" && a.dataset.topic !== key),
  );
}
if (filters.length) {
  const restore = () =>
    applyFilter(
      String(
        families.findIndex(
          (c) => c.id === new URLSearchParams(location.search).get("topic"),
        ),
      ),
    );
  filters.forEach(
    (b) =>
      (b.onclick = () => {
        const url = new URL(location.href);
        const key = b.dataset.filter;
        if (key === "-1") url.searchParams.delete("topic");
        else url.searchParams.set("topic", families[key].id);
        history.replaceState(null, "", url);
        applyFilter(key);
      }),
  );
  restore();
}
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
    one("[role=status]").textContent = t(
      "Browser storage is unavailable. Allow site storage to save your project.",
    );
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
    delete finder.dataset.feet;
    const output = one("#match");
    one("[role=status]").textContent = "";
    if (!finder.checkValidity()) {
      output.textContent = t("Check the route and quantity fields.");
      return;
    }
    one("#matchImage").src = "/p" + family.selectedIndex + ".webp";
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
        t("Estimated loop resistance ") +
        resistance.toFixed(3) +
        t(
          " Ω per run, using twice the cut length and nominal copper resistance at 20 °C. Check actual wire specifications.",
        );
    } else if (i === 0 && feet * 0.3048 > 100) {
      output.textContent = t(
        "This route exceeds a standard 100 m copper Ethernet channel. Review fiber or intermediate network equipment before choosing a patch cord.",
      );
      return;
    } else if (i === 0 && meters > 10)
      note = t(
        "For a long link, plan a fixed cable with patch cords at each end. Review total channel limits and stranded cord derating.",
      );
    else if (i === 1 && meters > 5)
      note = t(
        "Check tested bandwidth at this length and whether an active or directional cable is needed.",
      );
    else if (i === 2 && meters > 5)
      note = t(
        "Long unbalanced runs can pick up hum. Consider balanced connections if your equipment supports them.",
      );
    output.innerHTML = `<h2>${title}</h2><p>${ends} · ${spec}</p><h3>${feet} ft ${t("per run")}</h3><p>${count.value} ${count.valueAsNumber === 1 ? t("run") : t("runs")} · ${(feet * count.valueAsNumber).toFixed(1)} ${t("ft total ·")} ${(feet * 0.3048 * count.valueAsNumber).toFixed(2)} m</p><p>${check} ${note}</p><a href="${localeRoot}/${families[i].id}#compare">${t("Compare alternatives →")}</a>`;
    finder.dataset.feet = feet;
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
      one("[role=status]").textContent = t("Added to project list.");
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
  const totals = one("#totals");
  totals.hidden = !items.length;
  const units = items.reduce((n, item) => n + item.count, 0);
  const length = items.reduce((n, item) => n + item.count * item.feet, 0);
  totals.textContent =
    units +
    t(" cable runs · ") +
    length.toFixed(1) +
    t(" ft total · ") +
    (length * 0.3048).toFixed(2) +
    " m";
  one("#items").innerHTML =
    items
      .map((item, i) => {
        const [name, spec, ends, feet, count] = fields(item);
        return `<div class="line"><img alt="" src="/p${item.family}.webp"><a href="${localeRoot}/${families[item.family].id}#choice-${item.variant}">${name}</a><span>${spec}<br>${ends}</span><strong>${feet} ft × ${count}</strong><button data-edit="${i}" aria-expanded="false">${t("Edit")}</button><button data-remove="${i}">${t("Remove")}</button>
<form hidden class="edit-line"><label>${t("Feet per run")}<input type="number" name="feet" min="0.1" max="${item.family === 0 ? 328 : 66000}" step="0.1" required value="${feet}"></label><label>${t("Quantity")}<input type="number" name="quantity" min="1" max="9999" required value="${count}"></label><button class="cta">${t("Save changes")}</button></form></div>`;
      })
      .join("") ||
    `<div class="empty"><img src="/cover.webp" alt=""><div><h3>${t("Your project is empty")}</h3><p>${t("Choose a cable, set a length and save your first run.")}</p><a class="cta" href="${localeRoot}/finder">${t("Find my cable →")}</a></div></div>`;
  one("#items ~ .links").hidden = !items.length;
  one("#quote").hidden = one("#export").hidden = !items.length;
  all("[data-edit]").forEach((button, i) => {
    const editor = button.parentElement.querySelector("form");
    button.onclick = () => {
      editor.hidden = !editor.hidden;
      button.setAttribute("aria-expanded", !editor.hidden);
      button.textContent = editor.hidden ? t("Edit") : t("Cancel");
      if (editor.hidden) editor.reset();
      else editor.elements.feet.focus();
    };
    editor.onsubmit = (e) => {
      e.preventDefault();
      const updated = items.slice();
      updated[i] = {
        ...items[i],
        feet: editor.elements.feet.valueAsNumber,
        count: editor.elements.quantity.valueAsNumber,
      };
      if (storeList(updated)) {
        renderProject();
        one("[role=status]").textContent = t("Project updated.");
        all("[data-edit]")[i].focus();
      }
    };
  });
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
      [t("Cable"), t("Reference"), t("Ends"), t("Feet per run"), t("Quantity")],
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
    one("#copy").textContent = t("Copy request");
    one("#draft textarea").value =
      t("Please quote these cable requirements") +
      ":\n" +
      readList()
        .map(
          (item) =>
            item.count +
            " × " +
            fields(item)[0] +
            ", " +
            t("minimum") +
            " " +
            item.feet +
            t(" ft each · ") +
            fields(item)[2],
        )
        .join("\n") +
      "\n" +
      [...new Set(readList().map((item) => requests[item.family]))].join("\n") +
      "\n" +
      t(
        "Please include model numbers, available lengths, price breaks, test documentation and lead time.",
      );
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
    all(".variants > div").forEach((card, n) =>
      card.classList.toggle("selected", n === k),
    );
    const [name, use, spec, ends, check] = detail.options[k];
    one(".detail dl").innerHTML = [
      [t("Best for"), use],
      [t("Connection"), ends],
      [t("Reference"), spec],
      [t("Check before buying"), check],
      [t("Certification"), t("Verify exact model and length")],
    ]
      .map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`)
      .join("");
    one("#size").href = localeRoot + "/finder?type=" + i + "&option=" + k;
    one("#buy").href =
      "https://www.amazon.com/s?k=" + encodeURIComponent(marketNames[i][k]);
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
  const thumbs = all(".gallery > div button");
  const viewer = one("#viewer");
  let active = 0;
  function selectView(k) {
    active = (k + thumbs.length) % thumbs.length;
    const img = thumbs[active].querySelector("img");
    for (const target of all(".enlarge img,#viewer img")) {
      target.src = img.src;
      target.alt = img.alt;
    }
    one("#viewer span").textContent =
      active + 1 + " / " + thumbs.length + " · " + img.alt;
    thumbs.forEach((b, index) =>
      b.setAttribute("aria-pressed", active === index),
    );
  }
  thumbs.forEach((btn, index) => (btn.onclick = () => selectView(index)));
  one(".enlarge").onclick = () => {
    selectView(active);
    viewer.showModal();
  };
  all("#viewer div button").forEach(
    (btn, index) => (btn.onclick = () => selectView(active + (index ? 1 : -1))),
  );
  for (const el of [viewer, one(".gallery")]) {
    onSwipe(el, (step) => selectView(active + step));
    el.onkeydown = (e) => {
      if (e.key === "ArrowLeft") selectView(active - 1);
      if (e.key === "ArrowRight") selectView(active + 1);
    };
  }
  window.addEventListener("hashchange", () => {
    const match = location.hash.match(/^#choice-([0-2])$/);
    if (match) {
      configuration.selectedIndex = Number(match[1]);
      update();
    }
  });
}
