import fs from "node:fs";
import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  // Rewrites absolute URLs (/about-us/, /images/...) when the site is served
  // from a subfolder, e.g. https://<user>.github.io/BountifulStem/ before the
  // custom domain is connected. PATH_PREFIX is set by the deploy workflow.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Every <img> gets phone-, tablet- and desktop-sized copies in WebP plus the
  // original format, with width/height set. Templates can override `sizes`.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "auto"],
    widths: [400, 640, 800, 1200, 1920],
    sharpWebpOptions: { quality: 70 },
    failOnError: true,
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async", sizes: "(min-width: 900px) 50vw, 100vw" },
    },
  });

  eleventyConfig.addPassthroughCopy({ "src/images": "images", "src/assets": "assets"});

  const byDateDesc = (a, b) => b.date - a.date;
  eleventyConfig.addCollection("news", (api) => api.getFilteredByGlob("src/news/*.md").sort(byDateDesc));
  eleventyConfig.addCollection("programs", (api) => api.getFilteredByGlob("src/programs/*.md"));
  eleventyConfig.addCollection("leadership", (api) =>
    api.getFilteredByGlob("src/leadership/*.md").sort((a, b) => a.data.order - b.data.order));
  eleventyConfig.addCollection("events", (api) =>
    api.getFilteredByGlob("src/event/*.md").sort((a, b) => b.data.start.localeCompare(a.data.start)));

  // Curriculum, research and publications. A wrong "kind" stops the build, because the item would not show anywhere.
  const kinds = JSON.parse(fs.readFileSync("src/_data/researchKinds.json", "utf8")).map((k) => k.kind);
  eleventyConfig.addCollection("research", (api) => api.getFilteredByGlob("src/research/*.md").map((r) => {
    const { kind, title, summary, link, driveId, permalink } = r.data;
    if (!kinds.includes(kind)) throw new Error(`${r.inputPath}: kind must be one of ${kinds.join(", ")}`);
    if (!title || !summary) throw new Error(`${r.inputPath}: add a title and a summary`);
    if (!link && !driveId && !permalink) throw new Error(`${r.inputPath}: add a link, a driveId or a permalink`);
    return r;
  }).sort((a, b) => (b.data.year || "9999").localeCompare(a.data.year || "9999") || a.data.title.localeCompare(b.data.title)));
  eleventyConfig.addFilter("ofKind", (items, kind) => items.filter((r) => r.data.kind === kind));
  eleventyConfig.addFilter("withPdf", (items) => items.filter((r) => r.data.driveId));

  // Articles written with "###" and no "##" would skip a heading level for screen readers.
  // Raise them one level and keep the smaller look.
  eleventyConfig.addFilter("headingOrder", (html) => {
    if (/<h2[ >]/.test(html)) return html;
    return html.replace(/<h3([ >])/g, '<h2 class="sub"$1').replace(/<\/h3>/g, "</h2>");
  });

  const fmt = (d, opts) => new Date(typeof d === "string" ? d.replace(" ", "T") + (d.length <= 10 ? "T00:00:00Z" : "Z") : d)
    .toLocaleString("en-US", { timeZone: "UTC", ...opts });
  eleventyConfig.addFilter("sitemapPages", (pages) =>
    pages.filter((p) => p.url && p.url.endsWith("/")).sort((a, b) => a.url.localeCompare(b.url)));
  eleventyConfig.addFilter("navActive", (item, url) => item.url === url || (item.under && String(url).startsWith(item.under)) || (item.children || []).some((c) => c.url === url));
  eleventyConfig.addFilter("head", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("readableDate", (d) => fmt(d, { year: "numeric", month: "long", day: "numeric" }));
  eleventyConfig.addFilter("eventTime", (d) => fmt(d, { hour: "numeric", minute: "2-digit" }));
  eleventyConfig.addFilter("isoDate", (d) => fmt(d, { year: "numeric", month: "2-digit", day: "2-digit" }).replace(/(\d+)\/(\d+)\/(\d+)/, "$3-$1-$2"));
  eleventyConfig.addFilter("isUpcoming", (d) => new Date(d.replace(" ", "T") + "Z") >= new Date());
  eleventyConfig.addFilter("youtubeId", (u) => (u.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/) || [])[1]);
  eleventyConfig.addFilter("readingTime", (html) => Math.max(1, Math.round(String(html).replace(/<[^>]+>/g, " ").split(/\s+/).length / 220)));

  // Lazy-load images in Markdown content.
  eleventyConfig.amendLibrary("md", (md) => {
    const img = md.renderer.rules.image;
    md.renderer.rules.image = (tokens, idx, opts, env, self) => {
      tokens[idx].attrSet("loading", "lazy");
      tokens[idx].attrSet("decoding", "async");
      return img(tokens, idx, opts, env, self);
    };
  });

  // Very sharp phone screens (3x) would otherwise download photos far larger than
  // anyone can see. Ask for 60% of the width there, which is still close to 2x sharp.
  eleventyConfig.addTransform("phone-photo-sizes", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/ sizes="([^"]*?)(\d+)vw"/g, (_, before, vw) =>
      ` sizes="(max-width: 760px) and (min-resolution: 2.5dppx) ${Math.round(vw * 0.6)}vw, ${before}${vw}vw"`);
  });

  // Turn runs of 2+ image-only paragraphs in article bodies into a photo grid.
  eleventyConfig.addTransform("photo-grids", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    // Images arrive here already wrapped in <picture> by the image plugin.
    return content.replace(/(?:<p>\s*(?:<img [^>]*>|<picture>(?:(?!<\/picture>)[\s\S])*<\/picture>)\s*<\/p>\s*){2,}/g, (run) =>
      `<div class="photo-grid">${run.replace(/<\/?p>/g, "")}</div>\n`);
  });

  return {
    dir: { input: "src", includes: "_includes", layouts: "_includes/layouts", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
