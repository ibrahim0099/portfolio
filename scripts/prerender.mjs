// Renders the page to static HTML at build time and writes it into dist/index.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, COMMUNITY_URL } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

// While COMMUNITY_URL is empty the community buttons show "Opening soon" (also on the live site).
if (!COMMUNITY_URL) console.warn('note: COMMUNITY_URL is empty, so community buttons show "Opening soon".');
const htmlPath = path.join(dist, "index.html");
const template = fs.readFileSync(htmlPath, "utf8");
if (!template.includes("<!--app-html-->")) throw new Error("index.html is missing the <!--app-html--> marker");

const html = template.replace("<!--app-html-->", render());
fs.writeFileSync(htmlPath, html);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${path.relative(root, htmlPath)} (${Math.round(html.length / 1024)} KB)`);
