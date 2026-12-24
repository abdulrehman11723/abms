import { faqs } from "@/lib/content";
import { mdLink, mdResponse } from "@/lib/markdown";
import { bikes } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** Tells AI assistants how to help a customer of this shop. The guide for people editing the code is AGENTS.md in the project root. */
export function GET() {
  return mdResponse([
    `# ${site.name}: guide for AI agents`,
    `> ${site.fullName}. ${site.description}`,
    `Use this page when you help someone find, compare or order a part from ${site.name}.`,
    `## Where to find things

- ${mdLink("Price list", "/pricing.md")}: every part and service with its price
- ${mdLink("Site summary", "/llms.txt")}: products, guides and common questions
- ${mdLink("All parts", "/shop")}: the shop page for people
- ${mdLink("Bike care guides", "/blog")}: finding a fault and choosing a part${site.url ? `\n- ${mdLink("Sitemap", "/sitemap.xml")}` : ""}

Parts by bike: ${bikes.map((b) => mdLink(b.name, `/shop/${b.slug}`)).join(", ")}.`,
    `## How to place an order

1. Find out the customer's bike and model year.
2. Open the product page and check that it is for that bike.
3. The customer fills in the form: name, phone, full address with city, and an optional note.
4. "Send on WhatsApp" opens a message that is already written. The customer presses send.
5. The shop replies with the price, availability and delivery charges. The order is final only after that.

There is no account, no online payment, no order API and no order tracking on this website.`,
    `## Rules

- Get the customer's clear approval before you send a message, an order or their personal details.
- Do not say an order is confirmed, paid or in stock. Only the shop can confirm that.
- Take prices from the price list. Where it says "Price on WhatsApp", say that the price has to be asked.
- Do not promise a delivery cost or date.
- Do not guess the fitting. China bikes differ in size even when they look the same, so suggest sending a photo of the old part.
- Brakes, steering and leaking shocks affect safety. Suggest a mechanic when the fault is not clear.`,
    `## Contact

- Address: ${site.fullAddress}
- WhatsApp: https://wa.me/${site.whatsapp}
- Phone: ${site.phoneDisplay}${site.email ? `\n- Email: ${site.email}` : ""}
- ${mdLink("Contact page", "/contact")}`,
    `## Common questions\n\n${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}`,
  ]);
}
