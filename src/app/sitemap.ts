import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { collectionProducts, collections } from "@/lib/collections";
import { catalogUpdated, getProduct, imageSrc, products } from "@/lib/products";
import { absolute } from "@/lib/seo";

const photos = (names: string[]) => [...new Set(names)].map((name) => absolute(imageSrc(name)));

/** Every page Google should list, with its pictures. Cart and thank-you are left out on purpose. */
export default function sitemap(): MetadataRoute.Sitemap {
  const postDate = (p: (typeof posts)[number]) => p.updated ?? p.published;
  const lastPost = posts.map(postDate).sort().at(-1);
  return [
    {
      url: absolute(""),
      lastModified: catalogUpdated,
      images: [...photos(getProduct("beat-silencer-chrome")?.images ?? []), absolute("/tuning-cd-70.webp"), absolute("/tuning-cg-125.webp"), absolute("/banner.webp")],
    },
    { url: absolute("/shop"), lastModified: catalogUpdated },
    ...collections.map((c) => ({
      url: absolute(`/shop/${c.slug}`),
      lastModified: catalogUpdated,
      images: photos(collectionProducts(c.slug).flatMap((p) => p.images)),
    })),
    ...products.map((p) => ({ url: absolute(`/products/${p.slug}`), lastModified: catalogUpdated, images: photos(p.images) })),
    { url: absolute("/blog"), lastModified: lastPost },
    ...posts.map((p) => ({
      url: absolute(`/blog/${p.slug}`),
      lastModified: postDate(p),
      images: [p.image, ...[...p.body.matchAll(/^\{image:([^|]+)\|/gm)].map((m) => m[1])].map(absolute),
    })),
    { url: absolute("/about") },
    { url: absolute("/contact") },
  ];
}
