export const categories = [
  { slug: "silencers", name: "Silencers", cover: "beat-silencer-chrome" },
  { slug: "front-shocks", name: "Front Shocks", cover: "cg-125-front-shock" },
  { slug: "rear-shocks", name: "Rear Shocks", cover: "rear-shock-china-bike" },
  { slug: "shock-pumps", name: "Shock Pumps", cover: "abms-rear-shock-pump-cg-125" },
  { slug: "springs", name: "Springs", cover: "rear-shock-spring-cg-125" },
  { slug: "locks", name: "Locks", cover: "abms-safety-lock-black" },
  { slug: "cupsets", name: "Cupsets", cover: "abms-handle-cupset" },
  { slug: "accessories", name: "Accessories", cover: "mt-footrest-cd-70" },
  { slug: "electrical", name: "Electrical", cover: "abms-genuine-cdi-unit" },
  { slug: "oil-seals", name: "Oil Seals", cover: "oil-seal-cg-125" },
  { slug: "shock-parts", name: "Shock Parts", cover: "front-shock-nozzle-cg-125" },
  { slug: "services", name: "Workshop Services", cover: "cg-125-engine-repair" },
] as const;

export const bikes = [
  { slug: "cd-70", name: "CD 70" },
  { slug: "cg-125", name: "CG 125" },
  { slug: "china-bike", name: "China Bike" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
export type BikeSlug = (typeof bikes)[number]["slug"];

export type Product = {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  bike?: BikeSlug;
  /** Longer text for this product. Without it, the text of its category is shown. */
  about?: string;
  /** Price in rupees, or null to show "Price on WhatsApp". */
  price: number | null;
  /** File names in public/parts. To change a live photo, give the new one a new name: the host keeps the old picture under the same name for weeks.
   * Names are without .webp. Empty shows the ABMS logo. */
  images: string[];
};

type Entry = Omit<Product, "images"> & {
  /** Leave out when the photo has the same name as the slug. */
  images?: string[];
};

/** The day the products, prices or photos last changed. Update it with them: the sitemap tells Google this date. */
export const catalogUpdated = "2026-12-27";

const entries: Entry[] = [
  { slug: "front-shock-genuine-cg-125", title: "Front Shock Genuine CG 125", description: "Genuine front shock for CG 125.", category: "front-shocks", bike: "cg-125", price: 7500, images: ["cg-125-front-shock"] },
  { slug: "front-shock-genuine-cd-70", title: "Front Shock Genuine CD 70", description: "Genuine front shock for CD 70.", category: "front-shocks", bike: "cd-70", price: 6500, images: ["cd-70-front-shock"] },
  { slug: "china-jh-90-front-shock", title: "China JH 90 Front Shock", description: "Front shock for China JH 90.", category: "front-shocks", bike: "china-bike", price: 6500, images: ["china-bike-front-shock"] },
  { slug: "cg-125-rear-shock", title: "CG 125 Rear Shock", description: "Rear shock for CG 125.", category: "rear-shocks", bike: "cg-125", price: 5500 },
  { slug: "rear-shock-genuine-cd-70", title: "Rear Shock Genuine CD 70", description: "Genuine rear shock for CD 70.", category: "rear-shocks", bike: "cd-70", price: 4000 },
  { slug: "rear-shock-china-bike", title: "Rear Shock China Bike", description: "Rear shock for China bikes.", category: "rear-shocks", bike: "china-bike", price: 3750 },
  { slug: "abms-rear-shock-pump-cg-125", title: "ABMS Rear Shock Pump CG 125", description: "ABMS rear shock pump for CG 125.", category: "shock-pumps", bike: "cg-125", price: 3200 },
  { slug: "abms-rear-shock-pump-cd-70", title: "ABMS Rear Shock Pump CD 70", description: "ABMS rear shock pump for CD 70.", category: "shock-pumps", bike: "cd-70", price: 2200 },
  { slug: "rear-shock-pump-china-bike", title: "Rear Shock Pump China Bike", description: "Rear shock pump for China bikes.", category: "shock-pumps", bike: "china-bike", price: 2000 },
  { slug: "rear-shock-spring-cg-125", title: "Rear Shock Spring CG 125", description: "Rear shock spring for CG 125.", category: "springs", bike: "cg-125", price: 1500 },
  { slug: "rear-shock-spring-cd-70", title: "Rear Shock Spring CD 70", description: "Rear shock spring for CD 70.", category: "springs", bike: "cd-70", price: 1250, images: ["cd-70-rear-spring-black"] },
  { slug: "rear-shock-spring-china-bike", title: "Rear Shock Spring China Bike", description: "Rear shock spring for China bikes.", category: "springs", bike: "china-bike", price: 1450, images: ["china-bike-rear-spring-chrome"] },
  { slug: "beat-silencer-chrome", title: "Beat Silencer Chrome", description: "Beat silencer in chrome finish.", category: "silencers", price: 6000, images: ["beat-silencer-chrome", "beat-silencer-chrome-2"] },
  { slug: "abms-safety-lock-chrome", title: "ABMS Safety Lock Chrome", description: "ABMS safety lock in chrome finish.", category: "locks", price: 650 },
  { slug: "abms-safety-lock-black", title: "ABMS Safety Lock Black", description: "ABMS safety lock in black finish.", category: "locks", price: 850 },
  { slug: "abms-heavy-duty-mini-lock", title: "ABMS Heavy Duty Mini Lock", description: "ABMS heavy duty mini lock.", category: "locks", price: 1050 },
  { slug: "mt-footrest-cd-70", title: "MT Footrest CD 70", description: "MT footrest for CD 70.", category: "accessories", bike: "cd-70", price: 1200 },
  { slug: "extended-mud-flap-cg-125", title: "Extended Mud Flap CG 125", description: "Extended mud flap for CG 125.", category: "accessories", bike: "cg-125", price: 750 },
  { slug: "cg-125-tuning", title: "CG 125 Regular Tuning", description: "Regular tuning for CG 125 at our workshop.", category: "services", bike: "cg-125", price: 650, images: ["cg-125-tuning-poster"] },
  { slug: "cg-125-general-tuning", title: "CG 125 General Tuning", description: "General tuning for CG 125 at our workshop.", category: "services", bike: "cg-125", price: 800, images: ["cg-125-tuning-poster"] },
  { slug: "cd-70-tuning", title: "CD 70 Regular Tuning", description: "Regular tuning for CD 70 at our workshop.", category: "services", bike: "cd-70", price: 450, images: ["cd-70-tuning-poster"] },
  { slug: "cd-70-general-tuning", title: "CD 70 General Tuning", description: "General tuning for CD 70 at our workshop.", category: "services", bike: "cd-70", price: 600, images: ["cd-70-tuning-poster"] },
  { slug: "abms-genuine-cdi-unit", title: "ABMS Genuine CDI Unit", description: "ABMS genuine CDI unit.", category: "electrical", price: 1500 },

  // No price was given for these yet. Replace null with the price in rupees.
  { slug: "oil-seal-cg-125", title: "Oil Seal CG 125", description: "Oil seal for CG 125.", category: "oil-seals", bike: "cg-125", price: null },
  { slug: "oil-seal-cd-70", title: "Oil Seal CD 70", description: "Oil seal for CD 70.", category: "oil-seals", bike: "cd-70", price: null },
  { slug: "oil-seal-china-bike", title: "Oil Seal China Bike", description: "Oil seal for China bikes.", category: "oil-seals", bike: "china-bike", price: null },
  { slug: "control-spring-cg-125", title: "Control Spring CG 125", description: "Control spring for CG 125.", category: "springs", bike: "cg-125", price: null, about: "A small spring that works inside the front shock. Compare its size with your old one before you order." },
  { slug: "control-spring-cd-70", title: "Control Spring CD 70", description: "Control spring for CD 70.", category: "springs", bike: "cd-70", price: null, about: "A small spring that works inside the front shock. Compare its size with your old one before you order." },
  { slug: "control-spring-china-bike", title: "Control Spring China Bike", description: "Control spring for China bikes.", category: "springs", bike: "china-bike", price: null, about: "A small spring that works inside the front shock. Compare its size with your old one before you order." },
  { slug: "front-shock-nozzle-cg-125", title: "Front Shock Nozzle CG 125", description: "Front shock nozzle for CG 125.", category: "shock-parts", bike: "cg-125", price: null },
  { slug: "front-shock-nozzle-cd-70", title: "Front Shock Nozzle CD 70", description: "Front shock nozzle for CD 70.", category: "shock-parts", bike: "cd-70", price: null },
  { slug: "abms-handle-cupset", title: "ABMS Handle Cupset", description: "ABMS handle cupset for motorcycles.", category: "cupsets", price: null, about: "The cupset sits in the neck of the frame, where the handle turns. A worn one makes the handle feel loose or stick in one position." },
  { slug: "cg-125-engine-repair", title: "CG 125 Engine Repair", description: "Engine repair for CG 125 at our workshop.", category: "services", bike: "cg-125", price: null, about: "Bring your bike to our workshop and our mechanics will check the engine. Send us a message first so we can give you a time." },
];

export const products: Product[] = entries.map((p) => ({ ...p, images: p.images ?? [p.slug] }));

export const activeCategories = categories
  .map((c) => ({ ...c, count: products.filter((p) => p.category === c.slug).length }))
  .filter((c) => c.count > 0);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const imageSrc = (name: string) => `/parts/${name}.webp`;
export const formatPrice = (n: number | null) => (n === null ? "Price on WhatsApp" : `Rs. ${n.toLocaleString("en-US")}`);
export const bikeName = (slug?: string) => bikes.find((b) => b.slug === slug)?.name;
export const categoryName = (slug?: string) => categories.find((c) => c.slug === slug)?.name;
