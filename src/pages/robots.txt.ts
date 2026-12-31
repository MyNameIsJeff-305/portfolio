import type { APIRoute } from "astro";

// AI search and assistant crawlers are named on purpose: being found by them is a goal of this site.
const AI = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];

export const GET: APIRoute = ({ site }) =>
  new Response(`${AI.map((a) => `User-agent: ${a}`).join("\n")}\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap-index.xml", site).href}\n`);
