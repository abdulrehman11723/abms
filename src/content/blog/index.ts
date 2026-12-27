import { bikes, categories, formatPrice, getProduct, type Product } from "@/lib/products";
import { post as cg125 } from "./best-shocks-for-cg-125";
import { post as oilLeak } from "./bike-front-shock-oil-leak";
import { post as repair } from "./bike-shock-repair-lahore";
import { post as silencer } from "./bike-silencer-buying-guide-lahore";
import { post as tuning } from "./bike-tuning-guide-lahore";
import { post as cd70 } from "./cd-70-shocks-comfortable-ride";
import { post as china } from "./china-bike-parts-guide";
import { post as theft } from "./prevent-bike-theft-lahore";
import { post as signs } from "./signs-of-bad-bike-shocks";
import { post as compare } from "./cg-125-vs-cd-70";
import { post as checklist } from "./bike-maintenance-checklist-lahore";
import { post as rain } from "./bike-care-rainy-season-lahore";
import { post as winter } from "./bike-hard-start-winter-lahore";
import { post as average } from "./increase-bike-petrol-average";
import { post as engineOil } from "./bike-engine-oil-change-guide";
import { post as cdi } from "./bike-cdi-fault-symptoms";
import { post as usedBike } from "./used-bike-buying-checklist-lahore";
import { post as handle } from "./bike-handle-shaking-cupset";
import { post as pumpOrSpring } from "./shock-pump-vs-shock-spring";
import { post as chain } from "./bike-chain-maintenance-guide";
import { post as tyres } from "./bike-tyre-pressure-guide";
import { post as silencer125 } from "./cg-125-silencer-price-lahore";
import { post as silencer70 } from "./cd-70-silencer-price-lahore";
import { post as loud } from "./loud-bike-silencer-lahore";
import { post as silencerRepair } from "./bike-silencer-repair-lahore";
import covers from "./covers.json";
import { topics, type RawPost } from "./types";

/** Swaps {price:slug} for the current price, so posts never show an old one. */
export function fillPrices(text: string) {
  return text.replace(/\{price:([a-z0-9-]+)\}/g, (_, slug: string) => {
    const product = getProduct(slug);
    if (!product) throw new Error(`Blog post uses an unknown product: ${slug}`);
    return formatPrice(product.price);
  });
}

function prepare(raw: RawPost) {
  const body = fillPrices(raw.body.trim());
  const faqs = raw.faqs
    .trim()
    .split("\n")
    .map((line) => {
      const end = line.indexOf("? ") + 1;
      if (!end) throw new Error(`Blog question without an answer in ${raw.slug}: ${line}`);
      return { q: line.slice(0, end), a: fillPrices(line.slice(end + 1)) };
    });
  const words = `${body} ${faqs.map((f) => `${f.q} ${f.a}`).join(" ")}`.split(/\s+/).length;
  const cover = covers[raw.slug as keyof typeof covers];
  if (!cover) throw new Error(`Add ${raw.slug} to covers.json and run scripts/make-blog-covers.mjs`);
  return {
    ...raw,
    image: `/blog/${raw.slug}${"version" in cover ? `-v${cover.version}` : ""}.webp`,
    imageAlt: cover.alt,
    topicName: topics.find((t) => t.slug === raw.topic)!.name,
    answer: fillPrices(raw.answer),
    body,
    faqs,
    words,
    minutes: Math.max(1, Math.round(words / 220)),
    shopLinks: raw.shop.flatMap((slug) => [...categories, ...bikes].filter((c) => c.slug === slug)),
  };
}

export type Post = ReturnType<typeof prepare>;

/** In the order they appear on the blog page. Add a new post here. */
export const posts: Post[] = [
  silencer125, silencer70, loud, silencerRepair, repair, compare, signs, checklist, cg125, average, cd70, usedBike, oilLeak, cdi, tuning,
  winter, pumpOrSpring, engineOil, china, handle, silencer, chain, theft, tyres, rain,
].map(prepare);

/** Everything the blog search looks through: the title comes first, because a match there ranks higher. */
export const searchText = (p: Post) => ({
  title: `${p.h1} ${p.keyword}`.toLowerCase(),
  rest: [p.topicName, p.answer, ...p.shopLinks.map((c) => c.name), ...[...p.body.matchAll(/^##+ (.+)$/gm)].map((m) => m[1]), ...p.faqs.map((f) => f.q)]
    .join(" ")
    .toLowerCase(),
});

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** The guides linked from each /shop page, most useful first. Together they link to every post. */
const shopGuides: Record<string, RawPost[]> = {
  "cd-70": [cd70, silencer70, compare],
  "cg-125": [cg125, silencer125, compare],
  "china-bike": [china, checklist, chain],
  "front-shocks": [oilLeak, handle, signs],
  "rear-shocks": [signs, repair, cg125],
  "shock-pumps": [pumpOrSpring, repair, signs],
  springs: [pumpOrSpring, cd70, signs],
  silencers: [silencer, loud, silencerRepair],
  locks: [theft, usedBike, checklist],
  accessories: [handle, rain, tyres],
  electrical: [cdi, winter, rain],
  "oil-seals": [oilLeak, repair, rain],
  "shock-parts": [oilLeak, repair, signs],
  services: [tuning, engineOil, average],
};

/** Accessories have little in common, so they get their own guides. */
const productGuides: Record<string, RawPost[]> = {
  "beat-silencer-chrome": [silencer125, silencer70, silencer],
  "abms-handle-cupset": [handle, checklist, usedBike],
  "mt-footrest-cd-70": [cd70, compare, checklist],
  "extended-mud-flap-cg-125": [rain, chain, engineOil],
};

const shockCategories = ["front-shocks", "rear-shocks", "shock-pumps", "springs"];

const prepared = (raw: RawPost[]) => [...new Set(raw)].slice(0, 3).map((r) => getPost(r.slug)!);

export const postsForShop = (slug: string) => prepared(shopGuides[slug] ?? []);

/** The shock guide for the product's bike comes first, then the guides of its category. */
export function postsForProduct({ slug, category, bike }: Product) {
  const forBike = bike && shockCategories.includes(category) ? shopGuides[bike].slice(0, 1) : [];
  return prepared(productGuides[slug] ?? [...forBike, ...shopGuides[category]]);
}

/** Three posts on the same parts. Posts that have already been picked often step back, so every post gets links. */
const related = new Map<string, Post[]>();
const picked = new Map<string, number>();
for (const post of posts) {
  const score = (p: Post) => p.shop.filter((s) => post.shop.includes(s)).length - (picked.get(p.slug) ?? 0) * 0.6;
  const best = posts.filter((p) => p !== post).sort((a, b) => score(b) - score(a)).slice(0, 3);
  for (const p of best) picked.set(p.slug, (picked.get(p.slug) ?? 0) + 1);
  related.set(post.slug, best);
}

export const relatedPosts = (post: Post) => related.get(post.slug) ?? [];

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
