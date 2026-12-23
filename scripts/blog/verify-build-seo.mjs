import fs from "fs";
import path from "path";
import { MANDATORY_DISCLAIMER } from "./config.mjs";

const blogHtml = fs.readFileSync(path.join(process.cwd(), ".next/server/app/blog.html"), "utf-8");
const stagingDir = path.join(process.cwd(), "content/blog/staging");
const firstFile = fs.readdirSync(stagingDir).find((f) => f.endsWith(".json"));
const sampleArticle = JSON.parse(fs.readFileSync(path.join(stagingDir, firstFile), "utf-8"));
const artHtml = fs.readFileSync(
  path.join(process.cwd(), ".next/server/app/blog", `${sampleArticle.slug}.html`),
  "utf-8"
);

const checks = [
  ["Blog index has title", blogHtml.includes("Medical Insurance Resource Center")],
  ["Blog index has canonical link", blogHtml.includes('rel="canonical"') && blogHtml.includes("/blog")],
  ["Blog index has BreadcrumbList JSON-LD", blogHtml.includes('"@type":"BreadcrumbList"')],
  ["Blog index renders staging article card", blogHtml.includes(sampleArticle.slug)],
  ["Article has unique SEO title", artHtml.includes(sampleArticle.seoTitle.slice(0, 30))],
  ["Article has meta description", artHtml.includes('name="description"')],
  ["Article has canonical URL", artHtml.includes('rel="canonical"') && artHtml.includes(`/blog/${sampleArticle.slug}`)],
  ["Article has Open Graph article type", artHtml.includes("og:type") && artHtml.includes("article")],
  ["Article has Article JSON-LD", artHtml.includes('"@type":"Article"')],
  ["Article has BreadcrumbList JSON-LD", artHtml.includes('"@type":"BreadcrumbList"')],
  ["Article has FAQPage JSON-LD", artHtml.includes('"@type":"FAQPage"')],
  ["Article has staging noindex guard", artHtml.includes("noindex")],
  ["Article has exact mandatory disclaimer", artHtml.includes(MANDATORY_DISCLAIMER)],
  ["Article has authoritative .gov citation", artHtml.includes(".gov")],
  ["Article has contextual internal links", artHtml.includes('href="/contact"') || artHtml.includes('href="/medicare"') || artHtml.includes('href="/covered-california"')],
  ["Article has featured SVG image & alt text", artHtml.includes(sampleArticle.featuredImage.url) && artHtml.includes('alt="')],
];

let failed = 0;
for (const [label, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}: ${label}`);
  if (!ok) failed++;
}

if (failed > 0) {
  process.exit(1);
}
console.log(`\nALL ${checks.length}/${checks.length} RENDERED HTML & SEO CHECKS PASSED.`);
