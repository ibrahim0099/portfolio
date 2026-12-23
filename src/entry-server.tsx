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

// Read by scripts/prerender.mjs to stop a production build without the community link.
export { COMMUNITY_URL } from "./content";
