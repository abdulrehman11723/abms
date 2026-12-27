import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Faqs } from "@/components/faqs";
import { PageBanner } from "@/components/page-banner";
import { PostList } from "@/components/post-list";
import { richText } from "@/components/rich-text";
import { SectionHeading } from "@/components/section-heading";
import { Shop } from "@/components/shop";
import { postsForShop } from "@/content/blog";
import { collectionCover, collectionProducts, collections, getCollection } from "@/lib/collections";
import { bikes, formatPrice, imageSrc } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const c = getCollection((await params).slug);
  if (!c) return {};
  const cover = collectionCover(c.slug);
  return pageMetadata({ ...c, path: `/shop/${c.slug}`, image: cover ? imageSrc(cover) : undefined });
}

export default async function CollectionPage({ params }: PageProps<"/shop/[slug]">) {
  const c = getCollection((await params).slug);
  if (!c) notFound();
  const items = collectionProducts(c.slug);
  const guides = postsForShop(c.slug);
  const isBike = bikes.some((b) => b.slug === c.slug);

  return (
    <>
      <PageBanner title={c.h1} text={c.intro} image={collectionCover(c.slug)} />
      <div className="wrap pt-5"><Breadcrumbs trail={[{ name: "Shop", path: "/shop" }, { name: c.name, path: `/shop/${c.slug}` }]} /></div>
      <Shop category={isBike ? "" : c.slug} bike={isBike ? c.slug : ""} />
      <section className="wrap grid gap-12 pt-6 pb-16 sm:pb-24 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="grid content-start gap-9">
          {c.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="slant text-3xl sm:text-4xl">{s.heading}</h2>
              <p className="mt-3 max-w-2xl text-lg">{richText(s.text)}</p>
            </div>
          ))}
        </div>
        <div className="self-start rounded-xl bg-mist p-5 sm:p-7">
          <h2 className="slant text-3xl">{c.name} price in Lahore</h2>
          <ul className="mt-4">
            {items.map((p) => (
              <li key={p.slug} className="flex justify-between gap-4 border-b border-line py-3">
                <Link href={`/products/${p.slug}`} className="hover:text-red">{p.title}</Link>
                <span className="shrink-0 font-semibold">{formatPrice(p.price)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-muted">{c.slug === "services" ? "New parts are separate." : "Prices do not include delivery."}</p>
        </div>
      </section>
      {guides.length > 0 && (
        <section className="wrap pb-16 sm:pb-24">
          <SectionHeading title="Helpful guides" href="/blog" linkLabel="All guides" />
          <PostList posts={guides} />
        </section>
      )}
      <Faqs title={`${c.name} questions`} items={c.faqs} />
    </>
  );
}
