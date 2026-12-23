// Renders the page to static HTML at build time and writes it into dist/index.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, COMMUNITY_URL } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

// The site must not go live while the community button still says "Opening soon".
// Vercel sets VERCEL_ENV=production only for production deployments; previews still build.
if (!COMMUNITY_URL) {
  if (process.env.VERCEL_ENV === "production") {
    throw new Error("COMMUNITY_URL in src/content.ts is empty. Add the Skool address before going live.");
  }
  console.warn("note: COMMUNITY_URL is empty, so community buttons show \"Opening soon\".");
}
const htmlPath = path.join(dist, "index.html");
const template = fs.readFileSync(htmlPath, "utf8");
if (!template.includes("<!--app-html-->")) throw new Error("index.html is missing the <!--app-html--> marker");

const html = template.replace("<!--app-html-->", render());
fs.writeFileSync(htmlPath, html);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${path.relative(root, htmlPath)} (${Math.round(html.length / 1024)} KB)`);
