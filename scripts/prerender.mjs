// Renders the page to static HTML at build time and writes it into dist/index.html.
// Also writes the machine-readable files built from the same copy (src/site-data.ts):
// JSON-LD in index.html, dist/llms.txt and dist/sitemap.xml.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, COMMUNITY_URL, jsonLd, llmsTxt, sitemapXml } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

// While COMMUNITY_URL is empty the community buttons show "Opening soon" (also on the live site).
if (!COMMUNITY_URL) console.warn('note: COMMUNITY_URL is empty, so community buttons show "Opening soon".');
const htmlPath = path.join(dist, "index.html");
const template = fs.readFileSync(htmlPath, "utf8");
if (!template.includes("<!--app-html-->")) throw new Error("index.html is missing the <!--app-html--> marker");

if (!template.includes("<!--json-ld-->")) throw new Error("index.html is missing the <!--json-ld--> marker");

const buildDate = new Date().toISOString().slice(0, 10);
// Escape "<" so the JSON can never close the script tag early.
const ld = JSON.stringify(jsonLd(buildDate), null, 2).replace(/</g, "\\u003c");
const html = template
  .replace("<!--json-ld-->", `<script type="application/ld+json">\n${ld}\n    </script>`)
  .replace("<!--app-html-->", render());
fs.writeFileSync(htmlPath, html);
fs.writeFileSync(path.join(dist, "llms.txt"), llmsTxt());
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemapXml(buildDate));
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${path.relative(root, htmlPath)} (${Math.round(html.length / 1024)} KB), wrote llms.txt and sitemap.xml`);
