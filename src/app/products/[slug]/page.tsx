import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BuyBox } from "@/components/buy-box";
import { JsonLd } from "@/components/json-ld";
import { PostList } from "@/components/post-list";
import { ProductGrid } from "@/components/product-card";
import { ProductPhoto } from "@/components/product-photo";
import { richText } from "@/components/rich-text";
import { SectionHeading } from "@/components/section-heading";
import { postsForProduct } from "@/content/blog";
import { categoryContent } from "@/lib/content";
import { productDetails } from "@/lib/product-details";
import { bikeName, categoryName, formatPrice, getProduct, imageSrc, products } from "@/lib/products";
import { pageMetadata, productSchema, productSeo } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({
    ...productSeo(product),
    path: `/products/${product.slug}`,
    image: product.images[0] && imageSrc(product.images[0]),
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const bike = bikeName(product.bike);
  const content = categoryContent[product.category];
  const isService = product.category === "services";
  const others = products.filter((p) => p.slug !== product.slug);
  const related = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category && p.bike && p.bike === product.bike),
    ...others.filter((p) => p.category !== product.category && !(p.bike && p.bike === product.bike)),
  ].slice(0, 4);

  return (
    <div className="wrap py-6 sm:py-10">
      <JsonLd data={productSchema(product)} />
      <div className="mb-5">
        <Breadcrumbs
          trail={[
            { name: "Shop", path: "/shop" },
            { name: categoryName(product.category) ?? "", path: `/shop/${product.category}` },
            { name: product.title, path: `/products/${product.slug}` },
          ]}
        />
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:gap-14">
        <div className={`grid gap-4 self-start ${product.images.length > 1 ? "" : "md:sticky md:top-32"}`}>
          {!product.images.length && (
            <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-coal">
              <ProductPhoto product={product} alt={product.title} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          )}
          {product.images.map((image, i) => (
            <Image
              key={image}
              src={imageSrc(image)}
              alt={i === 0 ? product.title : `${product.title}, view ${i + 1}`}
              width={960}
              height={1200}
              preload={i === 0}
              sizes="(min-width: 1280px) 590px, (min-width: 768px) 50vw, 100vw"
              className="w-full rounded-xl"
            />
          ))}
        </div>
        <div className="md:self-start">
          <h1 className="slant text-5xl lg:text-6xl">{product.title}</h1>
          <p className="mt-4 text-3xl font-bold text-red">{formatPrice(product.price)}</p>
          <p className="mt-4 max-w-md text-lg">{productDetails[product.slug] ?? product.description}</p>
          <BuyBox product={product} />
          {content && (
            <div className="mt-8 max-w-md">
              <h2 className="text-xl font-bold">{isService ? "About this service" : "What it does"}</h2>
              <p className="mt-2">{product.about ?? content.about}</p>
              <h2 className="mt-6 text-xl font-bold">{isService ? "Before you come" : "Before you order"}</h2>
              <ul className="mt-2 grid list-disc gap-1.5 pl-5 marker:text-red">
                {content.checks.map((c) => <li key={c}>{richText(c)}</li>)}
              </ul>
            </div>
          )}
          {product.price !== null && (
            <div className="mt-6 max-w-md">
              <h2 className="text-xl font-bold">{product.title} price in Lahore</h2>
              <p className="mt-2">
                The {product.title} is {formatPrice(product.price)} at ABMS.{" "}
                {isService
                  ? "New parts are separate. Send the form and we confirm a time for your bike."
                  : "Delivery is separate. Send the form and we confirm the total for your area before you pay."}
              </p>
            </div>
          )}
          <dl className="mt-8 max-w-md border-t border-line">
            <div className="flex justify-between gap-4 border-b border-line py-3">
              <dt className="text-muted">Fits</dt>
              <dd className="text-right font-medium">{bike ? <Link href={`/shop/${product.bike}`} className="border-b-2 border-red hover:text-red">{bike}</Link> : "Ask us on WhatsApp"}</dd>
            </div>
            {!isService && (
              <div className="flex justify-between gap-4 border-b border-line py-3">
                <dt className="text-muted">Delivery</dt>
                <dd className="text-right font-medium">Charges confirmed when you order</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
      <section className="mt-16 sm:mt-24">
        <SectionHeading
          title="More parts"
          href={product.bike ? `/shop/${product.bike}` : "/shop"}
          linkLabel={bike ? `All ${bike} parts` : "View all parts"}
        />
        <ProductGrid products={related} />
      </section>
      <section className="mt-16 sm:mt-24">
        <SectionHeading title="Helpful guides" href="/blog" linkLabel="All guides" />
        <PostList posts={postsForProduct(product)} />
      </section>
    </div>
  );
}
