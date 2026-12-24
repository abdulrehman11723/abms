import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { bikes, imageSrc, products } from "@/lib/products";

export const metadata: Metadata = { title: "Page not found" };

const picks = ["cg-125-rear-shock", "beat-silencer-chrome", "abms-safety-lock-black", "abms-rear-shock-pump-cd-70"];

export default function NotFound() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-y-0 right-0 -z-10 w-full sm:w-1/2">
          <Image src={imageSrc("rear-shock-spring-china-bike")} alt="" fill loading="eager" sizes="(min-width: 640px) 50vw, 100vw" className="object-cover opacity-35 sm:opacity-90" />
          <div className="absolute inset-0 bg-linear-to-r from-ink to-transparent" />
        </div>
        <div className="wrap py-16 sm:py-28">
          <p aria-hidden="true" className="slant text-[clamp(8rem,24vw,17rem)] leading-[0.8] text-red">404</p>
          <h1 className="slant mt-7 text-4xl sm:text-6xl">This road ends here</h1>
          <p className="mt-4 max-w-md text-lg text-white/90">
            The page you opened does not exist or has moved. Choose your bike and we will get you back to the parts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn bg-red px-6 text-lg hover:bg-red-dark">All parts</Link>
            {bikes.map((b) => (
              <Link key={b.slug} href={`/shop/${b.slug}`} className="btn border border-white/60 bg-ink/50 px-5 text-lg hover:bg-white hover:text-ink">
                {b.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap py-14 sm:py-20">
        <SectionHeading title="Try one of these" />
        <ProductGrid products={products.filter((p) => picks.includes(p.slug))} />
      </section>
    </>
  );
}
