import { posts } from "@/content/blog";
import { faqs } from "@/lib/content";
import { mdLink as link, mdResponse } from "@/lib/markdown";
import { activeCategories, bikeName, formatPrice, products } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** A plain-text summary of the shop for AI assistants. Built from the product list, so prices stay in step. */
export function GET() {
  const sections = activeCategories.map((c) => {
    const items = products
      .filter((p) => p.category === c.slug)
      .map((p) => {
        const fits = bikeName(p.bike);
        return `- ${link(p.title, `/products/${p.slug}`)}: ${formatPrice(p.price)}${fits ? `. Fits ${fits}` : ""}`;
      });
    return `## ${link(c.name, `/shop/${c.slug}`)}\n\n${items.join("\n")}`;
  });

  return mdResponse([
    `# ${site.name}`,
    `> ${site.fullName}. ${site.description}`,
    `Prices are in Pakistani rupees (Rs.) and do not include delivery. There is no online payment: customers send the order form by WhatsApp${site.email ? " or email" : ""}, and the shop confirms price, availability and delivery charges.`,
    `## Contact\n\n- Address: ${site.fullAddress}\n- WhatsApp and phone: +${site.whatsapp} (${site.phoneDisplay})${site.email ? `\n- Email: ${site.email}` : ""}`,
    `## Pages\n\n- ${link("Price list", "/pricing.md")}\n- ${link("Guide for AI agents", "/agents.md")}\n- ${link("All parts", "/shop")}\n- ${link("About", "/about")}\n- ${link("Contact and FAQs", "/contact")}`,
    `## Guides\n\n${posts.map((p) => `- ${link(p.h1, `/blog/${p.slug}`)}: ${p.answer}`).join("\n")}`,
    ...sections,
    `## Common questions\n\n${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}`,
  ]);
}
