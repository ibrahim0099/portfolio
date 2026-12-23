import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

// Read by scripts/prerender.mjs.
export { COMMUNITY_URL } from "./content";
export { jsonLd, llmsTxt, sitemapXml } from "./site-data";
