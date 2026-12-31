import type { APIRoute } from "astro";
import { llmsText } from "../data/markdown";
export const GET: APIRoute = ({ site }) => new Response(llmsText(site!), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
