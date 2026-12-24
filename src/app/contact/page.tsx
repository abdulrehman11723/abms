import { MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Faqs } from "@/components/faqs";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { pageMetadata, pageSeo } from "@/lib/seo";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({ ...pageSeo.contact, path: "/contact" });

export default function ContactPage() {
  return (
    <>
    <div className="wrap grid items-center gap-10 py-12 sm:py-20 md:grid-cols-[1.3fr_1fr]">
      <div>
        <h1 className="slant text-5xl sm:text-6xl">Contact ABMS</h1>
        <p className="mt-5 max-w-lg text-lg">
          Looking for bike parts or shock work in Lahore? Send us your bike model and a photo of the old part on WhatsApp.
        </p>
        <p className="mt-4 max-w-lg text-lg">
          You can also check the <Link href="/shop" className="border-b-2 border-red font-semibold hover:text-red">bike parts price list</Link> or find the fault yourself with our{" "}
          <Link href="/blog" className="border-b-2 border-red font-semibold hover:text-red">bike care guides</Link>.
        </p>
        <p className="mt-6 text-3xl font-bold">{site.phoneDisplay}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappUrl(`Assalam o Alaikum ${site.name}, I need help finding a part. My bike is: `)} target="_blank" rel="noopener noreferrer" className="btn bg-wa text-white hover:bg-wa-dark">
            <WhatsAppIcon /> Message on WhatsApp
          </a>
          <a href={`tel:+${site.whatsapp}`} className="btn border border-ink hover:bg-ink hover:text-white">
            <Phone className="size-5" /> Call now
          </a>
        </div>
        <h2 className="slant mt-10 text-3xl">Visit the workshop</h2>
        <address className="mt-3 max-w-lg text-lg not-italic">{site.fullAddress}</address>
        <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn mt-4 border border-ink hover:bg-ink hover:text-white">
          <MapPin className="size-5" /> Open in Google Maps
        </a>
      </div>
      <Image src="/logo.webp" alt={`${site.name}, ${site.fullName}`} width={400} height={400} className="mx-auto w-full max-w-90" />
    </div>
    <Faqs />
    </>
  );
}
