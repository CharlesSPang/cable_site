import { editorial } from "./editorial.mjs";
import { guides, cables } from "./catalog.mjs";
import { selectors } from "./selection-tools.mjs";
const origin = "https://telaros.co";
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const org = {
  "@type": "Organization",
  "@id": origin + "/#brand",
  name: "TELAROS",
  url: origin + "/",
  logo: origin + "/icon.svg",
};
export function metadata(id, title, description) {
  const path = id === "index" ? "/" : "/" + id;
  const canonical = origin + path;
  const article = guides.find((g) => g[1] === id);
  const tool = selectors.findIndex((s) => s.id === id);
  const family =
    article?.[0] ??
    (tool >= 0
      ? tool
      : cables.findIndex(
          (c) => id === c.id || id === "setup-" + c.id || id === "lab-" + c.id,
        ));
  const image =
    origin +
    "/" +
    (article
      ? editorial[id][0]
      : id.startsWith("setup-")
        ? "room" + family
        : family === 3
          ? "copper"
          : family >= 0
            ? "hero" + family
            : id === "about"
              ? "studio"
              : id === "tools"
                ? "copper"
                : "cover") +
    ".webp";
  const indexable = !["404", "project"].includes(id);
  const parent = id.startsWith("lab-")
    ? ["cable-lab", "Cable Lab"]
    : article
      ? ["academy", "Cable Academy"]
      : tool >= 0
        ? ["tools", "Cable tools"]
        : id.startsWith("setup-")
          ? [cables[family].id, cables[family].name]
          : null;
  const trail = [["", "Home"], ...(parent ? [parent] : []), [id, title]];
  const schema = [
    org,
    {
      "@type": "WebSite",
      "@id": origin + "/#site",
      name: "TELAROS",
      url: origin + "/",
      publisher: { "@id": org["@id"] },
    },
  ];
  if (id !== "index")
    schema.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map(([key, name], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: origin + "/" + key,
      })),
    });
  schema.push({
    "@type": article
      ? "Article"
      : ["tools", "academy", "cable-lab"].includes(id)
        ? "CollectionPage"
        : "WebPage",
    name: title,
    url: canonical,
    description,
    image,
    inLanguage: "en-US",
    isPartOf: { "@id": origin + "/#site" },
    ...(article
      ? { headline: title, author: org, mainEntityOfPage: canonical }
      : {}),
  });
  const crumb = parent
    ? `<div class="crumb"><div class="wrap">${trail
        .slice(0, -1)
        .map(([key, name]) => `<a href="/${key}">${name}</a> / `)
        .join("")}${title}</div></div>`
    : "";
  return {
    path,
    indexable,
    crumb,
    head: `<title>${escape(title)} | TELAROS</title>
<meta name="description" content="${escape(description)}">
<meta name="robots" content="${indexable ? "index,follow,max-image-preview:large" : "noindex,follow"}">
${id === "404" ? "" : `<link rel="canonical" href="${canonical}">`}
<meta property="og:site_name" content="TELAROS"><meta property="og:locale" content="en_US">
<meta property="og:title" content="${escape(title)} | TELAROS"><meta property="og:description" content="${escape(description)}">
<meta property="og:type" content="${article ? "article" : "website"}"><meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image">
${indexable ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": schema }).replaceAll("<", "\\u003c")}</script>` : ""}`,
  };
}
