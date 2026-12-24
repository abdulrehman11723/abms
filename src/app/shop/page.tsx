import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { Shop } from "@/components/shop";
import { pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...pageSeo.shop, path: "/shop" });

export default function ShopPage() {
  const link = "border-b-2 border-red font-semibold hover:text-red";
  return (
    <>
      <PageBanner title="Bike parts in Lahore" text="Shocks, pumps, springs, silencers, locks and accessories. Pick your bike to see the parts made for it." image="beat-silencer-chrome-2" />
      <Shop />
      <section className="bg-mist py-14 sm:py-20">
        <div className="wrap max-w-4xl text-lg">
          <h2 className="slant text-4xl sm:text-5xl">Bike parts price list, in the open</h2>
          <p className="mt-5">
            Every part with a fixed price shows it on this page, so you can compare before you message us. Start with your
            bike: <Link className={link} href="/shop/cd-70">CD 70 parts</Link>, <Link className={link} href="/shop/cg-125">CG 125 parts</Link> or{" "}
            <Link className={link} href="/shop/china-bike">China bike parts</Link>.
          </p>
          <p className="mt-4">
            Not sure what is wrong? If the back bounces, look at <Link className={link} href="/shop/shock-pumps">shock pumps</Link>. If it sits
            low, look at <Link className={link} href="/shop/springs">shock springs</Link>. If oil shows on the front rods, you need{" "}
            <Link className={link} href="/shop/oil-seals">oil seals</Link>. For anything else, send us a photo on WhatsApp.
          </p>
        </div>
      </section>
    </>
  );
}
