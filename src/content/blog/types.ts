/** The categories on the blog page, in order. */
export const topics = [
  { slug: "shocks", name: "Shocks" },
  { slug: "maintenance", name: "Maintenance" },
  { slug: "engine", name: "Engine and tuning" },
  { slug: "buying", name: "Buying and security" },
] as const;

export type TopicSlug = (typeof topics)[number]["slug"];

export type RawPost = {
  slug: string;
  /** The phrase the post is written for. */
  keyword: string;
  topic: TopicSlug;
  /** Shown on the page as the main heading. */
  h1: string;
  /** Search title, 60 characters or fewer. */
  title: string;
  /** Search description, 155 characters or fewer. */
  description: string;
  published: string;
  updated?: string;
  /** Slugs of the /shop pages this post supports. */
  shop: string[];
  /** The direct answer, shown first. */
  answer: string;
  /**
   * ## and ### headings, "- " and "1. " lists, **bold**, [links](/path).
   * {price:product-slug} prints the current price, also in the answer and the FAQs. A line with {prices:slug,slug} prints a price table.
   * A line with {photos:slug,slug} shows up to three product photos with links.
   * A line with {image:/blog/file.webp|What it shows} shows a 1200x675 picture from public/.
   */
  body: string;
  /** One per line: "Question? Answer." */
  faqs: string;
};
