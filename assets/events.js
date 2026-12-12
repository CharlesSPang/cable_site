// Local measurement interface. No network requests or third-party tags.
const campaignKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
];
const params = new URLSearchParams(location.search);
const campaign = {};
const storageName = "telaros-campaign";
try {
  if (campaignKeys.some((key) => params.has(key))) {
    sessionStorage.removeItem(storageName);
    for (const key of campaignKeys) {
      const value = params.get(key);
      if (value && /^[a-z0-9_-]{1,64}$/i.test(value)) campaign[key] = value;
    }
    sessionStorage.setItem(storageName, JSON.stringify(campaign));
  } else {
    const stored = JSON.parse(sessionStorage.getItem(storageName) || "{}");
    for (const key of campaignKeys)
      if (
        typeof stored[key] === "string" &&
        /^[a-z0-9_-]{1,64}$/i.test(stored[key])
      )
        campaign[key] = stored[key];
  }
} catch {
  /* Session storage may be disabled. */
}
function track(event, details = {}) {
  window.dataLayer ??= [];
  window.dataLayer.push({
    event,
    page_path: location.pathname,
    ...campaign,
    ...details,
  });
}
if (document.querySelector("link[rel=canonical]")) track("telaros_page_view");
document.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link) return;
  if (link.hostname === "www.amazon.com" && link.pathname === "/s")
    track("amazon_search_click", {
      placement:
        link.id === "buy"
          ? "family"
          : link.closest("header")
            ? "header"
            : "other",
    });
  else if (link.hasAttribute("download") && link.pathname.endsWith(".pdf"))
    track("reference_download", { document_path: link.pathname });
  else if (link.pathname.endsWith("/finder") && link.closest(".reading"))
    track("tool_to_finder");
});
