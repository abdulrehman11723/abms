import { mdLink, mdResponse } from "@/lib/markdown";
import { activeCategories, bikeName, formatPrice, products } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** The full price list for AI assistants. Built from the product list, so prices stay in step. */
export function GET() {
  const tables = activeCategories.map((c) => {
    const rows = products
      .filter((p) => p.category === c.slug)
      .map((p) => `| ${mdLink(p.title, `/products/${p.slug}`)} | ${bikeName(p.bike) ?? "Ask first"} | ${formatPrice(p.price)} |`);
    return `## ${c.name}\n\n| Item | Fits | Price |\n| --- | --- | --- |\n${rows.join("\n")}`;
  });

  return mdResponse([
    `# ${site.name} price list`,
    `> Current prices of bike parts and services at ${site.fullName}, Lahore, in Pakistani rupees (PKR).`,
    `## How pricing works

- Prices are for one unit as listed on the product page.
- Delivery is not included. It depends on the city and the size of the parcel, and the shop confirms it before the customer agrees to the order.
- "Price on WhatsApp" means no price is published. Ask on WhatsApp at +${site.whatsapp}. Do not estimate it.
- There is no online payment on this website.`,
    ...tables,
    `## Order or ask\n\n- Address: ${site.fullAddress}\n- WhatsApp and phone: +${site.whatsapp} (${site.phoneDisplay})\n- ${mdLink("All parts", "/shop")}\n- ${mdLink("How ordering works", "/agents.md")}`,
  ]);
}
