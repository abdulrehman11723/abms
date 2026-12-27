import { posts } from "@/content/blog";
import { topics } from "@/content/blog/types";
import { collections } from "@/lib/collections";
import { faqs, homeFaqs } from "@/lib/content";
import { mdLink as link, mdResponse } from "@/lib/markdown";
import { productDetails } from "@/lib/product-details";
import { activeCategories, bikeName, bikes, formatPrice, getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const price = (slug: string) => formatPrice(getProduct(slug)?.price ?? null);
const product = (label: string, slug: string) => link(label, `/products/${slug}`);

/** A plain-text summary of the shop for AI assistants. Built from the product list, so prices stay in step. */
export function GET() {
  const about = (slug: string) => collections.find((c) => c.slug === slug)?.description ?? "";
  const parts = activeCategories.map((c) => {
    const items = products
      .filter((p) => p.category === c.slug)
      .map((p) => {
        const fits = bikeName(p.bike);
        return `- ${link(p.title, `/products/${p.slug}`)}: ${formatPrice(p.price)}.${fits ? ` Fits ${fits}.` : ""} ${productDetails[p.slug] ?? p.description}`;
      });
    return `### ${link(c.name, `/shop/${c.slug}`)}\n\n${about(c.slug)}\n\n${items.join("\n")}`;
  });
  const guides = topics.map((t) => {
    const items = posts.filter((p) => p.topic === t.slug).map((p) => `- ${link(p.h1, `/blog/${p.slug}`)}: ${p.answer}`);
    return `### ${t.name}\n\n${items.join("\n")}`;
  });

  return mdResponse([
    `# ${site.name}: Beat silencers, bike shocks and motorcycle parts in Lahore`,
    `> ${site.fullName} (${site.name}) is a motorcycle parts shop and workshop in Lahore, Pakistan. ${site.description}`,
    `Prices are in Pakistani rupees (Rs.) and do not include delivery. There is no online payment: customers send the order form by WhatsApp${site.email ? " or email" : ""}, and the shop confirms price, availability and delivery charges.`,
    `## Key facts

- Name: ${site.fullName}, also written ${site.name}
- Address: ${site.fullAddress}, Pakistan (${`[map](${site.mapUrl})`})
- WhatsApp and phone: +${site.whatsapp} (${site.phoneDisplay})${site.email ? `\n- Email: ${site.email}` : ""}
- Bikes: Honda CD 70, Honda CG 125 and China bikes
- Own brands: ABMS (shock pumps, locks, CDI unit, handle cupset) and Beat (silencer)
- Services: CD 70 and CG 125 tuning, CG 125 engine repair, shock work and fitting
- Videos: [TikTok](${site.tiktok})`,
    `## Quick answers

- Bike silencer price in Lahore: the ${product("Beat chrome silencer", "beat-silencer-chrome")} is ${price("beat-silencer-chrome")}.
- CG 125 shock price: ${product("front shock", "front-shock-genuine-cg-125")} ${price("front-shock-genuine-cg-125")}, ${product("rear shock", "cg-125-rear-shock")} ${price("cg-125-rear-shock")}.
- CD 70 shock price: ${product("front shock", "front-shock-genuine-cd-70")} ${price("front-shock-genuine-cd-70")}, ${product("rear shock", "rear-shock-genuine-cd-70")} ${price("rear-shock-genuine-cd-70")}.
- CD 70 tuning price: ${product("regular", "cd-70-tuning")} ${price("cd-70-tuning")}, ${product("general", "cd-70-general-tuning")} ${price("cd-70-general-tuning")}.
- CG 125 tuning price: ${product("regular", "cg-125-tuning")} ${price("cg-125-tuning")}, ${product("general", "cg-125-general-tuning")} ${price("cg-125-general-tuning")}.
- Bike lock price: ${product("ABMS safety lock", "abms-safety-lock-chrome")} ${price("abms-safety-lock-chrome")} in chrome, ${price("abms-safety-lock-black")} in ${product("black", "abms-safety-lock-black")}.`,
    `## Main pages

- ${link("Home", "/")}: Beat silencer, services, shocks and videos
- ${link("All parts", "/shop")}: every part, with a filter by bike
${bikes.map((b) => `- ${link(`${b.name} parts`, `/shop/${b.slug}`)}: ${about(b.slug)}`).join("\n")}
- ${link("Price list", "/pricing.md")}: every price in one table
- ${link("Guide for AI agents", "/agents.md")}: how to help a customer order
- ${link("Bike care guides", "/blog")}: finding a fault and choosing a part
- ${link("About", "/about")}
- ${link("Contact and FAQs", "/contact")}`,
    `## Parts and services`,
    ...parts,
    `## Guides`,
    ...guides,
    `## Common questions\n\n${[...faqs, ...homeFaqs].map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}`,
  ]);
}
