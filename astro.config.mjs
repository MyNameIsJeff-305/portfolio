// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// `site` feeds the canonical URLs, sitemap, robots.txt, llms.txt and JSON-LD.
// If the domain changes, also update the redirect in netlify.toml.
export default defineConfig({
  site: "https://mgrdev.us",
  integrations: [sitemap()],
  build: { inlineStylesheets: "always" },
});
