import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { collections } from "@/lib/collections";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url || "http://localhost:3000";
  return ["", "/shop", "/blog", "/about", "/contact", ...posts.map((p) => `/blog/${p.slug}`), ...collections.map((c) => `/shop/${c.slug}`), ...products.map((p) => `/products/${p.slug}`)].map((path) => ({ url: base + path }));
}
