const one = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const menu = one("#menu");
menu.onclick = () =>
  menu.setAttribute("aria-expanded", one("header").classList.toggle("open"));
one("header nav").onclick = () => {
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
const form = one("form");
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
  function filter(key) {
    all("[data-by]").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.by === key),
    );
    all(".cards a").forEach(
      (card) => (card.querySelector("strong").textContent = card.dataset[key]),
    );
    one("#note").hidden = key !== "standard";
  }
  all("[data-by]").forEach(
    (button) => (button.onclick = () => filter(button.dataset.by)),
  );
  one("header nav a").addEventListener("click", () => filter("name"));
  if (location.search === "?by=scene") filter("scene");
}
