import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { activeCategories, bikes } from "@/lib/products";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./whatsapp-icon";

const pages = [
  { href: "/shop", label: "All parts" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact and FAQs" },
  { href: "/cart", label: "Your cart" },
];

const shockSlugs = ["front-shocks", "rear-shocks", "shock-pumps", "springs", "oil-seals", "shock-parts"];
const partGroups = [
  { title: "Shocks", items: activeCategories.filter((c) => shockSlugs.includes(c.slug)) },
  { title: "Other parts", items: activeCategories.filter((c) => !shockSlugs.includes(c.slug)) },
];

const link = "inline-block py-1.5 text-white/80 hover:text-yellow";
const heading = "slant mb-3 text-2xl text-yellow";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t-4 border-red bg-ink text-white">
      <div className="wrap flex flex-col gap-7 py-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="slant text-4xl sm:text-5xl lg:text-6xl">Can&apos;t find your part?</h2>
          <p className="mt-3 max-w-lg text-lg text-white/85">
            Send us a photo of the old one with your bike model. We will tell you which part fits.
          </p>
        </div>
        <div className="flex flex-col gap-3 min-[420px]:flex-row">
          <a
            href={whatsappUrl(`Assalam o Alaikum ${site.name}, I am looking for a part. My bike is: `)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-wa px-6 text-lg hover:bg-wa-dark"
          >
            <WhatsAppIcon /> Send a photo
          </a>
          <a href={`tel:+${site.whatsapp}`} className="btn border border-white/60 px-6 text-lg hover:bg-white hover:text-ink">
            <Phone className="size-5" /> {site.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="bg-coal">
        <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:py-16 md:grid-cols-4 lg:grid-cols-[1.4fr_0.85fr_0.85fr_1fr_1fr] lg:gap-x-12">
          <div className="col-span-2 flex items-start gap-5 md:col-span-4 lg:col-span-1 lg:block">
            <Image src="/logo.webp" alt="ABMS logo" width={130} height={130} className="size-24 shrink-0 lg:size-32" />
            <div className="lg:mt-5">
              <p className="text-lg font-semibold">{site.fullName}</p>
              <p className="mt-2 max-w-sm text-white/80">
                Shock parts, silencers, locks and workshop service for everyday Pakistani bikes.
              </p>
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 flex max-w-sm gap-2 py-1 text-white/80 hover:text-yellow">
                <MapPin className="mt-0.5 size-5 shrink-0" />
                <address className="not-italic">{site.fullAddress}</address>
              </a>
              <a href={site.tiktok} target="_blank" rel="noopener noreferrer" className={`${link} mt-1`}>ABMS on TikTok</a>
              {site.email && (
                <a href={`mailto:${site.email}`} className={`${link} mt-1 break-all`}>
                  <Mail className="mr-2 inline size-4.5" />
                  {site.email}
                </a>
              )}
            </div>
          </div>
          {partGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className={heading}>{group.title}</h3>
              <ul>
                {group.items.map((c) => (
                  <li key={c.slug}>
                    <Link className={link} href={`/shop/${c.slug}`}>{c.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Shop by bike">
            <h3 className={heading}>Shop by bike</h3>
            <ul>
              {bikes.map((b) => (
                <li key={b.slug}>
                  <Link className={link} href={`/shop/${b.slug}`}>{b.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Pages">
            <h3 className={heading}>ABMS</h3>
            <ul>
              {pages.map((p) => (
                <li key={p.href}>
                  <Link className={link} href={p.href}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="wrap flex min-h-24 items-center py-6 pr-24 text-white/80">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
