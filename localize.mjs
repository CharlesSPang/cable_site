import { load } from "cheerio";
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";

const site = "https://telaros.co";
const locales = [
  ["", "en-US", "English (US)", "Language"],
  ["/ja", "ja-JP", "日本語", "言語"],
  ["/ko", "ko-KR", "한국어", "언어"],
  ["/zh", "zh-CN", "简体中文", "语言"],
];
const read = (path) => readFileSync(path, "utf8");
const scripts = ["site", "calculator", "lab"]
  .map((name) => read("assets/" + name + ".js"))
  .join("\n");
const keys = [...scripts.matchAll(/\bt\(\s*"([^"]+)"/g)].map((m) => m[1]);
const normalize = (text) => text.trim().replace(/\s+/g, " ");

export function localize(data, pages, guide) {
  const originals = readdirSync("dist")
    .filter((f) => f.endsWith(".html"))
    .map((file) => [file, read("dist/" + file)]);
  const urls = [];
  for (const [root, lang, , label] of locales) {
    const out = "dist" + root;
    mkdirSync(out, { recursive: true });
    const dict = root ? JSON.parse(read("locales" + root + ".json")) : {};
    const t = (text) =>
      Object.hasOwn(dict, normalize(text))
        ? text.replace(/\S[\s\S]*\S|\S/, () => dict[normalize(text)])
        : text;
    function required(text) {
      if (
        root &&
        /[A-Za-z]/.test(text) &&
        !Object.hasOwn(dict, normalize(text))
      )
        throw new Error(lang + " missing translation: " + text);
      return t(text);
    }
    const translated = JSON.parse(
      JSON.stringify(data, (key, value) =>
        typeof value === "string" && key !== "id" && key !== "source"
          ? required(value)
          : value,
      ),
    );
    const marketNames = data.projects.map((p, i) =>
      p.options.map(
        ([name]) =>
          "TELAROS " + name + " " + (i === 1 ? "Cable" : data.families[i].name),
      ),
    );
    const messages = Object.fromEntries(keys.map((k) => [k, required(k)]));
    writeFileSync(
      out + "/data.js",
      Object.entries({ ...translated, marketNames, messages, localeRoot: root })
        .map(([k, v]) => "const " + k + "=" + JSON.stringify(v) + ";")
        .join("\n"),
    );
    translated.families.forEach((family, i) =>
      guide(family, translated.projects[i], root, t),
    );
    urls.push(...pages.map((path) => site + root + path));
    for (const [file, html] of originals) {
      const $ = load(html);
      const canonical = $("link[rel=canonical]").attr("href");
      const localized = (url) => site + root + url.slice(site.length);
      $("html").attr("lang", lang);
      if (root) {
        $("[data-keys]").each((_, el) =>
          $(el).attr("data-keys", $(el).attr("data-keys") + " " + $(el).text()),
        );
        $("body,body *")
          .not("script,style")
          .contents()
          .each((_, node) => {
            if (node.type === "text")
              node.data = node.data.replace(
                /^(\s*\/\s+)?([\s\S]*)$/,
                (_, slash = "", body) => slash + required(body),
              );
          });
        for (const attr of ["aria-label", "alt", "placeholder"])
          $("[" + attr + "]").attr(attr, (_, v) => required(v));
        $('a[href^="/"]').attr("href", (_, href) => root + href);
        $('script[src="/data.js"]').attr("src", root + "/data.js");
        const title =
          required(
            $("title")
              .text()
              .replace(/ \| TELAROS$/, ""),
          ) + " | TELAROS";
        $("title").text(title);
        $('meta[property="og:title"]').attr("content", title);
        $('meta[name=description],meta[property="og:description"]').attr(
          "content",
          (_, v) => required(v),
        );
        $('meta[property="og:locale"]').attr("content", lang.replace("-", "_"));
        $('meta[property="og:url"]').attr("content", (_, v) => localized(v));
        if (canonical)
          $("link[rel=canonical]").attr("href", localized(canonical));
        const script = $('script[type="application/ld+json"]');
        if (script.length) {
          const schema = JSON.parse(script.text());
          for (const obj of schema["@graph"]) {
            for (const crumb of obj.itemListElement || []) {
              crumb.item = localized(crumb.item);
              crumb.name = t(crumb.name);
            }
            if (!obj.inLanguage) continue;
            obj.inLanguage = lang;
            for (const field of ["name", "headline", "description"])
              if (obj[field]) obj[field] = t(obj[field]);
            for (const field of ["url", "mainEntityOfPage"])
              if (obj[field]) obj[field] = localized(obj[field]);
          }
          script.text(JSON.stringify(schema).replaceAll("<", "\\u003c"));
        }
      }
      if (canonical)
        for (const [prefix, tag] of [...locales, ["", "x-default"]]) {
          $("<link>")
            .attr({
              rel: "alternate",
              hreflang: tag,
              href: site + prefix + canonical.slice(site.length),
            })
            .appendTo("head");
        }
      const picker = $("<select>").attr({
        id: "locale",
        "aria-label": label,
        autocomplete: "off",
      });
      for (const [prefix, tag, name] of locales) {
        const option = $("<option>")
          .attr({ value: prefix, lang: tag })
          .text(name);
        if (prefix === root) option.attr("selected", "");
        picker.append(option);
      }
      $(".utility .wrap > span").empty().append(picker);
      writeFileSync(out + "/" + file, $.html());
    }
  }
  writeFileSync(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.map((u) => "<url><loc>" + u + "</loc></url>").join("") +
      "</urlset>",
  );
}
