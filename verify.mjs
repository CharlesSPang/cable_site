// Fail the publishing build when a generated page breaks discovery or navigation.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const files = readdirSync("dist", { recursive: true }).filter((f) =>
  f.endsWith(".html"),
);
const site = "https://telaros.co";
const read = (file) => readFileSync("dist/" + file, "utf8");
const map = new Set(
  [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]),
);
const titles = new Set();
const descriptions = new Set();
for (const file of files) {
  const html = read(file);
  const path =
    "/" + file.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");
  const canonical = site + path;
  const languages = {
    "": "en-US",
    "/ja": "ja-JP",
    "/ko": "ko-KR",
    "/zh": "zh-CN",
  };
  const prefix = path.match(/^\/(ja|ko|zh)(?=\/)/)?.[0] ?? "";
  assert(html.includes('<html lang="' + languages[prefix] + '">'), file);
  assert(html.includes('id="locale"'), file);
  assert(html.includes('src="' + prefix + '/data.js"'), file);
  if (!file.endsWith("404.html")) {
    const route = path.slice(prefix.length);
    for (const [root, tag] of [
      ...Object.entries(languages),
      ["", "x-default"],
    ]) {
      assert(
        html.includes(
          'hreflang="' + tag + '" href="' + site + root + route + '"',
        ),
        file + " missing " + tag,
      );
    }
  }
  const publicPage = !["404.html", "project.html"].includes(
    file.split("/").pop(),
  );
  assert.equal(
    (html.match(/<h1\b/g) || []).length,
    1,
    file + " needs a single primary heading",
  );
  assert.equal(html.includes('content="noindex,follow"'), !publicPage, file);
  if (publicPage) {
    assert(map.delete(canonical), canonical + " missing from sitemap");
    assert(html.includes('rel="canonical" href="' + canonical + '"'), file);
    const graph = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
    )["@graph"];
    assert(
      graph.some(
        (o) =>
          o.url === canonical &&
          o.inLanguage === languages[prefix] &&
          o.name !== "TELAROS",
      ),
      file,
    );
    const title = html.match(/<title>(.+?)<\/title>/)[1];
    const description = html.match(/name="description" content="([^"]+)"/)[1];
    assert(
      !titles.has(title) && !descriptions.has(description),
      "Duplicate metadata in " + file,
    );
    titles.add(title);
    descriptions.add(description);
    const image = html.match(/property="og:image" content="([^"]+)"/)[1];
    assert(existsSync("dist" + new URL(image).pathname), image);
  }
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*|#[^"]+)"/g)) {
    const { pathname, hash } = new URL(href, canonical);
    const target = pathname.endsWith("/")
      ? pathname.slice(1) + "index.html"
      : pathname.slice(1) + (pathname.includes(".") ? "" : ".html");
    assert(existsSync("dist/" + target), file + " links to missing " + href);
    if (hash)
      assert(
        read(target).includes('id="' + hash.slice(1) + '"'),
        file + " missing anchor " + href,
      );
  }
}
assert.equal(map.size, 0, "Unexpected sitemap entries: " + [...map]);
console.log(
  "Verified metadata, sitemap and internal links for " +
    files.length +
    " HTML files.",
);
