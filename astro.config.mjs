// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// `site` feeds the canonical URLs, sitemap, robots.txt, llms.txt and JSON-LD.
// Change it here when the site moves to a custom domain.
export default defineConfig({
  site: "https://mynameisjeffportfolio.netlify.app",
  integrations: [sitemap()],
  build: { inlineStylesheets: "always" },
});
