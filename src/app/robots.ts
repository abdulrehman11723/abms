import type { MetadataRoute } from "next";
import { absolute } from "@/lib/seo";

/** AI assistants and AI search. They are named so that it is clear they may read the shop and send customers to it. */
const aiBots = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended",
];

/**
 * Everything is open. The cart and thank-you pages are not blocked here on purpose:
 * they carry a noindex tag, and Google can only see that tag if it may open them.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiBots, allow: "/" },
    ],
    sitemap: absolute("/sitemap.xml"),
  };
}
