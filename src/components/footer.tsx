import { Mail, MapPin, Phone, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { activeCategories, bikes } from "@/lib/products";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./whatsapp-icon";

const shockSlugs = ["front-shocks", "rear-shocks", "shock-pumps", "springs", "oil-seals", "shock-parts"];
const toLink = (c: { slug: string; name: string }) => ({ href: `/shop/${c.slug}`, label: c.name });

/** Keep the same number of links in each column, so they end on one line. */
const columns = [
  { title: "Shocks", links: activeCategories.filter((c) => shockSlugs.includes(c.slug)).map(toLink) },
  { title: "Other parts", links: activeCategories.filter((c) => !shockSlugs.includes(c.slug)).map(toLink) },
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All parts" },
      ...bikes.map((b) => ({ href: `/shop/${b.slug}`, label: `${b.name} parts` })),
      { href: "/products/beat-silencer-chrome", label: "Beat silencer" },
      { href: "/cart", label: "Your cart" },
    ],
  },
  {
    title: "ABMS",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About us" },
      { href: "/blog", label: "Bike care guides" },
      { href: "/contact", label: "Contact and FAQs" },
      { href: site.tiktok, label: "TikTok videos" },
      { href: site.mapUrl, label: "Find us on the map" },
    ],
  },
];

const contacts = [
  { icon: MapPin, title: "Visit the workshop", text: site.fullAddress, href: site.mapUrl },
  { icon: Phone, title: "Call or WhatsApp", text: site.phoneDisplay, href: `tel:+${site.whatsapp}` },
  site.email
    ? { icon: Mail, title: "Email us", text: site.email, href: `mailto:${site.email}` }
    : { icon: Play, title: "Watch our work", text: "Workshop videos on TikTok", href: site.tiktok },
];

const newTab = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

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
        <div className="wrap py-12 sm:py-16">
          <div className="grid gap-x-8 gap-y-7 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-4">
              <Image src="/logo.webp" alt="ABMS logo" width={88} height={88} className="size-22 shrink-0" />
              <p className="text-lg leading-snug font-semibold">{site.fullName}</p>
            </div>
            {contacts.map(({ icon: Icon, title, text, href }) => (
              <a key={title} href={href} {...newTab(href)} className="group flex items-start gap-4 lg:pt-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-red transition-colors group-hover:bg-yellow group-hover:text-ink">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold group-hover:text-yellow">{title}</span>
                  <span className="mt-0.5 block break-words text-white/80">{text}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 sm:gap-x-8 lg:grid-cols-4">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="slant mb-3 text-2xl text-yellow">{column.title}</h3>
                <ul>
                  {column.links.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} {...newTab(href)} className="inline-block py-1.5 text-white/80 hover:text-yellow">{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap flex min-h-24 items-center py-6 pr-24 text-white/80">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
