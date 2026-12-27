import { getImageProps } from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { SectionHeading } from "./section-heading";
import { WhatsAppIcon } from "./whatsapp-icon";

export function Workshop() {
  const alt = "Abdul Rehman Honda Specialist. Honda CG125 service, genuine parts and expert care.";
  const { props: desktop } = getImageProps({ alt, src: "/banner.webp", width: 1717, height: 916, sizes: "(min-width: 1024px) 760px, 100vw" });
  const { props: mobile } = getImageProps({ alt, src: "/banner-mobile.webp", width: 941, height: 1672, sizes: "100vw" });
  return (
    <section className="wrap grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
      <picture>
        <source media="(min-width: 640px)" srcSet={desktop.srcSet} sizes={desktop.sizes} width={1717} height={916} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img {...mobile} className="h-auto w-full rounded-xl" />
      </picture>
      <div>
        <SectionHeading title="Our workshop" />
        <p className="text-lg">
          ABMS is a workshop as well as a parts shop. Our mechanics work on shocks and offer{" "}
          <Link href="/shop/services" className="border-b-2 border-red font-semibold hover:text-red">bike tuning</Link> for CD 70 and
          CG 125, and <Link href="/products/cg-125-engine-repair" className="border-b-2 border-red font-semibold hover:text-red">CG 125 engine repair</Link>, so
          you can have your part fitted by the people who sold it.
        </p>
        <p className="mt-4 text-lg">Tell us your bike model and what is wrong. We will reply with a time.</p>
        <a
          href={whatsappUrl(`Assalam o Alaikum ${site.name}, I want to ask about service/tuning for my bike. Model: `)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn mt-7 bg-wa text-white hover:bg-wa-dark"
        >
          <WhatsAppIcon /> Ask the workshop
        </a>
      </div>
    </section>
  );
}
