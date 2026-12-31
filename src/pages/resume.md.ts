import { resumeMarkdown } from "../data/markdown";
export const GET = () => new Response(resumeMarkdown, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
