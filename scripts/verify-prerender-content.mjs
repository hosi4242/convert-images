import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const routes = [
  "/image-converter", "/image-compressor", "/image-resizer",
  "/image-size-compare", "/image-dpi-calculator", "/image-editor",
  "/batch-converter", "/qr-code", "/calculator", "/loan-calculator",
  "/installment-calculator", "/unit-converter", "/time-calculator", "/time-zone-overlap", "/cup-to-gram",
  "/text-tools", "/text-cleaner", "/pdf-tools", "/about", "/privacy",
  "/terms", "/contact", "/timer",
];
const toolRoutes = new Set(routes.filter((route) =>
  !["/about", "/privacy", "/terms", "/contact", "/timer"].includes(route)
));

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function fail(route, reason) {
  throw new Error(`${route}: ${reason}`);
}

let checkedToolPages = 0;
for (const route of routes) {
  const file = resolve("dist", `${route.slice(1)}.html`);
  let html;
  try {
    html = await readFile(file, "utf8");
  } catch {
    fail(route, "prerendered HTML file is missing");
  }

  const canonical = `https://toolmingle.dev${route}`;
  if (!html.includes(`href="${canonical}"`)) fail(route, "route-specific canonical URL is missing");

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1 || !visibleText(h1Matches[0][1])) {
    fail(route, `expected exactly one non-empty H1; found ${h1Matches.length}`);
  }

  // The timer page uses <article> elements for individual use-case cards, not as its content wrapper.
  // Measure its full <main> so the first card is not mistaken for the entire page content.
  const articleMatch = route === "/timer" ? null : html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
  const contentHtml = articleMatch?.[1] ?? html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
  const contentLength = visibleText(contentHtml).length;
  const minimumLength = toolRoutes.has(route) ? 500 : 180;
  if (contentLength < minimumLength) {
    fail(route, `visible main content is too short (${contentLength} chars; minimum ${minimumLength})`);
  }

  if (toolRoutes.has(route)) {
    checkedToolPages++;
    if (!/사용 예시|Examples/i.test(contentHtml)) fail(route, "usage examples heading is absent from prerendered HTML");
    if (!/자주 묻는 질문|Frequently asked questions/i.test(contentHtml)) fail(route, "FAQ heading is absent from prerendered HTML");

    // Count only entries inside the dedicated SEO FAQ section. Some tools (such as
    // Cup to Gram) also use <details> for ingredient guides and reference tables.
    const faqSection = [...contentHtml.matchAll(/<section\b[^>]*>[\\s\\S]*?<\\/section>/gi)]
      .find(([section]) => /자주 묻는 질문|Frequently asked questions/i.test(section));
    const visibleFaqCount = faqSection
      ? (faqSection[0].match(/<details\\b/gi) ?? []).length
      : 0;
    if (visibleFaqCount < 3) fail(route, `expected at least 3 FAQ entries in the FAQ section; found ${visibleFaqCount}`);

    const schemaMatch = html.match(/<script id="toolmingle-seo-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    if (!schemaMatch) fail(route, "JSON-LD structured data is missing");
    let schema;
    try {
      schema = JSON.parse(schemaMatch[1]);
    } catch {
      fail(route, "JSON-LD is not valid JSON");
    }
    const graph = schema["@graph"] ?? [];
    const faqSchema = graph.find((item) => item["@type"] === "FAQPage");
    const schemaFaqCount = faqSchema?.mainEntity?.length ?? 0;
    if (schemaFaqCount !== visibleFaqCount) {
      fail(route, `visible FAQ count (${visibleFaqCount}) does not match FAQ structured data (${schemaFaqCount})`);
    }
  }

  console.log(`Prerender content verified: ${route} (${contentLength} visible characters)`);
}

console.log(`Prerender content verification passed: ${routes.length} routes, ${checkedToolPages} tool pages`);
