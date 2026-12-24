import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { Workshop } from "@/components/workshop";
import { imageSrc } from "@/lib/products";
import { pageMetadata, pageSeo } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ ...pageSeo.about, path: "/about", image: imageSrc("cg-125-rear-shock") });

export default function AboutPage() {
  return (
    <>
      <PageBanner title="Bike shock specialist in Lahore" text="ABMS is Abdul Rehman Auto & Shock Specialist. Shocks are our main work." image="cg-125-rear-shock" />
      <section className="wrap grid items-center gap-10 py-16 sm:py-24 md:grid-cols-2 lg:gap-16">
        <div className="grid gap-5 text-lg">
          <h2 className="slant text-4xl sm:text-5xl">We repair shocks, so we know which parts last</h2>
          <p>
            ABMS is the workshop and parts shop of Abdul Rehman, on {site.fullAddress}. We work on the bikes most people in Lahore ride
            every day: <Link className="border-b-2 border-red font-semibold hover:text-red" href="/shop/cd-70">CD 70</Link>,{" "}
            <Link className="border-b-2 border-red font-semibold hover:text-red" href="/shop/cg-125">CG 125</Link> and{" "}
            <Link className="border-b-2 border-red font-semibold hover:text-red" href="/shop/china-bike">China bikes</Link>.
          </p>
          <p>
            Alongside genuine parts we sell our own ABMS products: rear shock pumps, safety locks, CDI units and the Beat
            silencer. Our name is on them, so you know who to call.
          </p>
          <p>
            We also write down what we tell customers every day. Start with the{" "}
            <Link className="border-b-2 border-red font-semibold hover:text-red" href="/blog/signs-of-bad-bike-shocks">signs of bad bike shocks</Link>, or see all our{" "}
            <Link className="border-b-2 border-red font-semibold hover:text-red" href="/blog">bike care guides</Link>.
          </p>
          <p>
            Every order goes through WhatsApp. You talk to us directly, send photos of your old part if you need to, and
            confirm the price before anything is sent.
          </p>
          <Link href="/shop" className="btn mt-2 justify-self-start bg-red text-white hover:bg-red-dark">Shop parts</Link>
        </div>
        <Image src={imageSrc("abms-rear-shock-pump-cd-70")} alt="ABMS rear shock pumps next to their box" width={960} height={1200} sizes="(min-width: 768px) 50vw, 100vw" className="w-full rounded-xl" />
      </section>
      <div className="bg-mist"><Workshop /></div>
    </>
  );
}
