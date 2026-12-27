import type { Metadata } from "next";
import type { Post } from "@/content/blog";
import { productDetails } from "./product-details";
import { bikeName, categoryName, formatPrice, imageSrc, type Product } from "./products";
import { site } from "./site";

export const absolute = (path: string) => site.url + path;

/**
 * Title, description and focus keyword of the fixed pages.
 * Shop pages have theirs in collections.ts. Product pages are written by productSeo below.
 */
export const pageSeo = {
  home: {
    keyword: "beat silencer in lahore",
    title: "Beat Silencer in Lahore | Bike Silencers & Parts | ABMS",
    description: "Beat silencer by ABMS in Lahore: powerful sound and chrome finish. Bike silencers, shocks and parts for CD 70, CG 125 and China bikes. Order on WhatsApp.",
  },
  shop: {
    keyword: "bike parts price in lahore",
    title: "Bike Parts Price in Lahore | CD 70, CG 125, China | ABMS",
    description: "Bike parts price list in Lahore: shocks, pumps, springs, silencers, locks and CDI units for CD 70, CG 125 and China bikes. Order on WhatsApp.",
  },
  blog: {
    keyword: "bike care tips lahore",
    title: "Bike Care Tips and Guides for Lahore Riders | ABMS Blog",
    description: "Bike care tips for Lahore riders from the ABMS workshop: shock repair, silencers, tuning, China bike parts and theft prevention for CD 70 and CG 125.",
  },
  about: {
    keyword: "bike shock specialist in lahore",
    title: "Bike Shock Specialist in Lahore | About ABMS",
    description: "ABMS is Abdul Rehman Auto & Shock Specialist: bike shock parts, the Beat silencer and CD 70 and CG 125 tuning for riders in Lahore.",
  },
  contact: {
    keyword: "bike parts shop lahore contact",
    title: "Contact ABMS | Bike Parts Shop, Lahore | 0314-4712975",
    description: "Contact ABMS for bike parts and shock work in Lahore. WhatsApp or call 0314-4712975, or read answers on ordering, fitting and delivery.",
  },
};

export function pageMetadata({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const images = [image ?? "/opengraph-image.jpg"];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: "en_PK", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const hook: Record<Product["category"], string> = {
  "front-shocks": "Steady braking and no more dipping",
  "rear-shocks": "Comfortable with a passenger or a load",
  "shock-pumps": "Stops the bounce after speed breakers",
  springs: "Brings back the right height and support",
  silencers: "Chrome finish with the name stamped in the metal",
  locks: "Metal lock with keys and engraved ABMS name",
  cupsets: "For a handle that turns smoothly",
  accessories: "Made for everyday bikes",
  electrical: "For a steady spark and easy starting",
  "oil-seals": "Stops oil leaking from the front shock",
  "shock-parts": "Repair your front shock instead of replacing it",
  services: "Work by our own mechanics at the ABMS workshop",
};

export function productSeo(p: Product) {
  const service = p.category === "services";
  const priced = p.price !== null;
  return {
    keyword: `${p.title}${priced ? " price" : ""} in lahore`.toLowerCase(),
    title: `${p.title}${priced ? " Price" : ""} in Lahore | ABMS`,
    description: `${p.title}${priced ? ` price in Lahore: ${formatPrice(p.price)}` : " in Lahore"}. ${hook[p.category]}. ${
      service ? "Book" : priced ? "Order" : "Ask the price"
    } from ABMS on WhatsApp, ${site.phoneDisplay}.`,
  };
}

const businessId = absolute("/#business");

export const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MotorcycleRepair", "AutoPartsStore"],
      "@id": businessId,
      name: site.name,
      legalName: site.fullName,
      description: site.description,
      url: absolute("/"),
      logo: absolute("/logo.webp"),
      image: absolute("/banner.webp"),
      address: {
        "@type": "PostalAddress",
        streetAddress: `${site.address.street}, ${site.address.area}`,
        addressLocality: site.address.city,
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      hasMap: site.mapUrl,
      currenciesAccepted: "PKR",
      telephone: `+${site.whatsapp}`,
      sameAs: [site.tiktok],
      ...(site.email ? { email: site.email } : {}),
      areaServed: [
        { "@type": "City", name: "Lahore" },
        { "@type": "Country", name: "Pakistan" },
      ],
    },
    { "@type": "WebSite", "@id": absolute("/#website"), name: site.name, url: absolute("/"), publisher: { "@id": businessId } },
  ],
};

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: absolute(t.path) })),
});

/** Null for parts with no price yet: Google marks a Product without a price as an error. */
export function productSchema(p: Product) {
  const url = absolute(`/products/${p.slug}`);
  const description = productDetails[p.slug] ?? p.description;
  const provider = { "@type": "Organization", "@id": businessId, name: site.name };
  const offers = { "@type": "Offer", url, price: p.price, priceCurrency: "PKR", seller: provider, areaServed: { "@type": "Country", name: "Pakistan" } };
  if (p.category === "services")
    return { "@context": "https://schema.org", "@type": "Service", name: p.title, serviceType: p.slug.endsWith("tuning") ? "Motorcycle tuning" : "Motorcycle engine repair", description, url, provider, areaServed: { "@type": "City", name: "Lahore" }, ...(p.price === null ? {} : { offers }) };
  if (p.price === null) return null;
  const brand = p.title.startsWith("ABMS") ? "ABMS" : p.title.startsWith("Beat") ? "Beat" : null;
  const bike = bikeName(p.bike);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: p.title,
    description,
    sku: p.slug,
    category: categoryName(p.category),
    url,
    image: p.images.map((i) => absolute(imageSrc(i))),
    ...(brand ? { brand: { "@type": "Brand", name: brand } } : {}),
    ...(bike ? { additionalProperty: { "@type": "PropertyValue", name: "Fits", value: bike } } : {}),
    offers,
  };
}

const publisher = { "@type": "Organization", "@id": businessId, name: site.name, url: absolute("/"), logo: { "@type": "ImageObject", url: absolute("/logo.webp") } };

export const articleSchema = (post: Post) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.h1,
  description: post.description,
  url: absolute(`/blog/${post.slug}`),
  mainEntityOfPage: absolute(`/blog/${post.slug}`),
  image: { "@type": "ImageObject", url: absolute(post.image), width: 1200, height: 675 },
  datePublished: post.published,
  dateModified: post.updated ?? post.published,
  author: publisher,
  publisher,
  keywords: post.keyword,
  articleSection: post.topicName,
  wordCount: post.words,
  inLanguage: "en-PK",
});

export const blogSchema = (posts: Post[]) => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  name: `${site.name} blog`,
  url: absolute("/blog"),
  publisher,
  blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.h1, url: absolute(`/blog/${p.slug}`), image: absolute(p.image), datePublished: p.published })),
});
