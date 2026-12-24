import { site } from "./site";

/** Helpers for the plain-text files made for AI assistants: llms.txt, agents.md and pricing.md. */
export const mdLink = (label: string, path: string) => `[${label}](${site.url}${path})`;

/** Served as plain text so that every browser shows it instead of downloading it. */
export const mdResponse = (blocks: string[]) =>
  new Response(`${blocks.join("\n\n")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
