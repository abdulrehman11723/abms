import { Award, BadgeCheck, Handshake, Settings, ShieldCheck, Volume2, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Faqs } from "@/components/faqs";
import { HomeGuide } from "@/components/home-seo";
import { ProductGrid } from "@/components/product-card";
import { PostList } from "@/components/post-list";
import { SectionHeading } from "@/components/section-heading";
import { Services } from "@/components/services";
import { ShockTabs } from "@/components/shock-tabs";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { Videos } from "@/components/videos";
import { Workshop } from "@/components/workshop";
import { posts } from "@/content/blog";
import { homeFaqs, shockSigns } from "@/lib/content";
import { activeCategories, formatPrice, getProduct, imageSrc, products, type Product } from "@/lib/products";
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

const beatFeatures = [
  { icon: BadgeCheck, title: "Premium", text: "Quality" },
  { icon: Volume2, title: "Powerful", text: "Sound" },
  { icon: ShieldCheck, title: "Durable", text: "& long lasting" },
  { icon: Award, title: "Best", text: "Performance" },
];

function BeatHero({ beat }: { beat: Product }) {
  return (
    <section className="overflow-hidden bg-ink bg-[radial-gradient(60rem_36rem_at_78%_35%,#5a3200,transparent_70%)] text-white">
      <div className="wrap grid items-center gap-x-10 pt-8 pb-10 sm:pt-12 lg:grid-cols-2 lg:pb-14">
        <div>
          <h1 className="slant">
            <span className="block bg-linear-to-b from-yellow to-orange bg-clip-text pr-3 text-[clamp(6rem,14vw,11rem)] leading-[0.85] text-transparent">Beat</span>
            <span className="mt-2 block text-4xl sm:text-5xl lg:text-6xl">Bike silencer by ABMS</span>
          </h1>
          <p lang="ur" dir="rtl" className="mt-4 w-fit text-2xl leading-relaxed text-yellow">آپ کے دلوں کی دھڑکن</p>
          <p className="mt-3 max-w-md text-lg text-white/90">
            The Beat silencer gives your bike a powerful sound and a clean chrome shine. It is our own muffler brand, with the
            Beat name stamped into the metal so you know yours is real. Send us your bike model and we will confirm the fitting.
          </p>
          <p className="mt-5 text-4xl font-bold">{formatPrice(beat.price)}</p>
          <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row">
            <a href={whatsappUrl(orderMessage([{ product: beat, qty: 1 }]))} target="_blank" rel="noopener noreferrer" className="btn bg-wa px-6 text-lg hover:bg-wa-dark">
              <WhatsAppIcon /> Buy on WhatsApp
            </a>
            <Link href={`/products/${beat.slug}`} className="btn border border-white/60 px-6 text-lg hover:bg-white hover:text-ink">See details</Link>
          </div>
        </div>
        <div className="relative aspect-4/3 overflow-hidden rounded-2xl max-lg:row-start-1 max-lg:mb-8 lg:aspect-auto lg:h-full lg:min-h-130">
          <Image
            src={imageSrc(beat.images[0])}
            alt="Chrome Beat silencer with the ABMS sticker and the Beat name stamped into the metal"
            fill
            preload
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <ul aria-label="Beat silencer features" className="mt-10 grid grid-cols-2 gap-y-7 rounded-2xl border border-yellow/60 py-6 sm:grid-cols-4 sm:divide-x sm:divide-yellow/40 lg:col-span-2">
          {beatFeatures.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col items-center px-2 text-center">
              <Icon className="size-11 text-yellow sm:size-12" strokeWidth={1.5} aria-hidden="true" />
              <span className="slant mt-3 text-2xl text-yellow sm:text-3xl">{title}</span>
              <span className="font-medium">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ShockBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="relative h-80 sm:absolute sm:inset-y-0 sm:right-0 sm:-z-10 sm:h-auto sm:w-1/2">
        <Image
          src={imageSrc("rear-shock-china-bike")}
          alt="Pair of red and chrome rear shocks"
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink to-transparent to-50% sm:bg-linear-to-r" />
      </div>
      <div className="wrap relative -mt-14 pb-14 sm:mt-0 sm:flex sm:min-h-[min(42rem,calc(100dvh-7rem))] sm:items-center sm:py-20">
        <div className="sm:w-3/5 lg:w-1/2">
          <h2 className="slant text-[clamp(3.25rem,7.2vw,6rem)] leading-[0.9]">
            Bike shocks in Lahore that <span className="text-yellow">take the road</span>
          </h2>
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
  // Our own products, the ones shown nowhere else on this page first.
  const own = products.filter((p) => /^(ABMS|Beat)/.test(p.title)).sort((a, b) => Number(b.slug === "abms-handle-cupset") - Number(a.slug === "abms-handle-cupset"));

  return (
    <>
      {beat && <BeatHero beat={beat} />}

      <section className="wrap py-16 sm:py-24">
        <SectionHeading title="Shop by part" text="Start with the part you need, then choose your bike." href="/shop" linkLabel="View all parts" />
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {activeCategories.map((c) => c.cover && (
            <li key={c.slug}>
              <Link href={`/shop/${c.slug}`} className="group relative block aspect-4/5 overflow-hidden rounded-xl bg-coal text-white">
                <Image
                  src={imageSrc(c.cover)}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 200px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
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

      <Services />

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

      <ShockBanner />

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
        <SectionHeading title="Made by ABMS" text="Our own handle cupset, locks, CDI unit, shock pumps and silencer." href="/shop" linkLabel="View all parts" />
        <ProductGrid products={own} />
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
