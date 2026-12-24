import { Handshake, Settings, ShieldCheck, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Faqs } from "@/components/faqs";
import { HomeGuide } from "@/components/home-seo";
import { ProductGrid } from "@/components/product-card";
import { PostList } from "@/components/post-list";
import { SectionHeading } from "@/components/section-heading";
import { ShockTabs } from "@/components/shock-tabs";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { Videos } from "@/components/videos";
import { Workshop } from "@/components/workshop";
import { posts } from "@/content/blog";
import { categoryContent, homeFaqs, shockSigns } from "@/lib/content";
import { activeCategories, formatPrice, getProduct, imageSrc, products } from "@/lib/products";
import { pageMetadata, pageSeo } from "@/lib/seo";
import { site } from "@/lib/site";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({ ...pageSeo.home, path: "/" });

const reasons = [
  { icon: Wrench, title: "Expert mechanics", text: "Advice from people who fit these parts." },
  { icon: Settings, title: "Genuine parts", text: "Genuine and ABMS parts, clearly named." },
  { icon: ShieldCheck, title: "Reliable service", text: "Fitting and tuning at our workshop." },
  { icon: Handshake, title: "Customer satisfaction", text: "You deal with us directly on WhatsApp." },
];

const steps = [
  { title: "Choose your part", text: "Add parts to the cart, or open one and buy it straight away." },
  { title: "Send the order", text: "WhatsApp opens with the parts, quantity and total already written." },
  { title: "We confirm", text: "We reply with availability and delivery charges for your city." },
];

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="relative h-80 sm:absolute sm:inset-y-0 sm:right-0 sm:-z-10 sm:h-auto sm:w-1/2">
        <Image
          src={imageSrc("rear-shock-china-bike")}
          alt="Pair of red and chrome rear shocks"
          fill
          preload
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink to-transparent to-50% sm:bg-linear-to-r" />
      </div>
      <div className="wrap relative -mt-14 pb-14 sm:mt-0 sm:flex sm:min-h-[min(42rem,calc(100dvh-7rem))] sm:items-center sm:py-20">
        <div className="sm:w-3/5 lg:w-1/2">
          <h1 className="slant text-[clamp(3.25rem,7.2vw,6rem)] leading-[0.9]">
            Bike shocks in Lahore that <span className="text-yellow">take the road</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/90 sm:text-xl">
            Motorcycle spare parts from shock specialists: front shocks, rear shocks, pumps and springs for CD 70, CG 125 and China bikes, from {site.fullName}.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <Link href="/shop" className="btn bg-red px-7 text-lg hover:bg-red-dark">Shop parts</Link>
            <a href={whatsappUrl(`Assalam o Alaikum ${site.name}, I need a part for my bike. Model: `)} target="_blank" rel="noopener noreferrer" className="btn border border-white/60 px-7 text-lg hover:bg-white hover:text-ink">
              <WhatsAppIcon /> Ask us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const beat = getProduct("beat-silencer-chrome");
  const extras = products.filter((p) => ["locks", "electrical"].includes(p.category));

  return (
    <>
      <Hero />

      <section aria-label="Why ABMS" className="bg-coal text-white">
        <ul className="wrap grid grid-cols-2 gap-x-5 gap-y-8 py-10 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Icon className="size-8 shrink-0 text-yellow" strokeWidth={1.75} />
              <div>
                <h2 className="text-lg leading-tight font-bold">{title}</h2>
                <p className="mt-1 text-white/80">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap py-16 sm:py-24">
        <SectionHeading title="Shop by part" text="Start with the part you need, then choose your bike." href="/shop" linkLabel="View all parts" />
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
          {activeCategories.map((c) => c.cover && (
            <li key={c.slug}>
              <Link href={`/shop/${c.slug}`} className="group relative block aspect-4/5 overflow-hidden rounded-xl bg-coal text-white">
                <Image
                  src={imageSrc(c.cover)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 240px, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 via-35% to-transparent to-60%" />
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="slant block text-2xl group-hover:text-yellow sm:text-3xl">{c.name}</span>
                  <span className="mt-1 block text-white/85">{c.count} {c.count === 1 ? "product" : "products"}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="wrap">
          <SectionHeading title="Shock parts for your bike" text="Choose your bike to see the full shock, the pump and the spring made for it." />
          <ShockTabs />
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <SectionHeading title="Does your shock need work?" text="Three signs you can check yourself, without opening anything." />
        <ul className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
          {shockSigns.map((s) => (
            <li key={s.title} className="flex flex-col items-start md:px-8 md:first:pl-0 md:last:pr-0">
              <h3 className="slant text-3xl">{s.title}</h3>
              <p className="mt-3 mb-4 text-lg">{s.text}</p>
              <Link href={s.href} className="mt-auto border-b-2 border-red py-1 font-semibold hover:text-red">{s.link}</Link>
            </li>
          ))}
        </ul>
      </section>

      {beat && (
        <section className="bg-ink text-white">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-90 md:min-h-160">
              <Image src={imageSrc(beat.images[0])} alt="Chrome Beat silencer with ABMS sticker" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col items-start justify-center px-4 py-14 sm:px-10 lg:px-16">
              <h2 className="slant text-6xl text-yellow lg:text-8xl">Beat silencer</h2>
              <p lang="ur" dir="rtl" className="mt-5 text-2xl leading-relaxed">آپ کے دلوں کی دھڑکن</p>
              <p className="mt-3 max-w-md text-lg text-white/90">{categoryContent.silencers?.about}</p>
              <p className="mt-6 text-4xl font-bold">{formatPrice(beat.price)}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={whatsappUrl(orderMessage([{ product: beat, qty: 1 }]))} target="_blank" rel="noopener noreferrer" className="btn bg-wa hover:bg-wa-dark">
                  <WhatsAppIcon /> Buy on WhatsApp
                </a>
                <Link href={`/products/${beat.slug}`} className="btn border border-white/60 hover:bg-white hover:text-ink">See details</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="wrap py-16 sm:py-24">
        <SectionHeading title="ABMS locks and CDI" text="Our own products, with the ABMS name on each one." href="/shop/locks" linkLabel="View locks" />
        <ProductGrid products={extras} />
      </section>

      <section className="bg-red py-16 text-white sm:py-20">
        <div className="wrap">
          <h2 className="slant mb-10 text-4xl sm:text-5xl lg:text-6xl">How to order</h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span aria-hidden="true" className="slant text-7xl text-yellow">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-1 text-lg">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Workshop />

      <HomeGuide />
      <section className="wrap pb-16 sm:pb-24">
        <SectionHeading title="Bike care guides" text="Know the problem before you pay for a part." href="/blog" linkLabel="All guides" />
        <PostList posts={posts.slice(0, 3)} />
      </section>
      <Faqs title="Bike shock questions" items={homeFaqs} />
      <Videos />
    </>
  );
}
