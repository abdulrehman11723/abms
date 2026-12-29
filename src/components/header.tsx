"use client";

import { Menu, Search, ShoppingCart, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { site } from "@/lib/site";

const nav = [
  { href: "/shop", label: "All Parts" },
  { href: "/shop/cd-70", label: "CD 70" },
  { href: "/shop/cg-125", label: "CG 125" },
  { href: "/shop/china-bike", label: "China Bike" },
  { href: "/shop/silencers", label: "Beat Silencer" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const notices = ["Genuine parts", "Expert mechanics", "CD 70, CG 125 and China bikes", `Order on WhatsApp ${site.phoneDisplay}`];

export function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  // The page behind the QR code has no menu, only a way to the products.
  const plain = usePathname() === "/verify";
  const icon = "grid size-11 place-items-center rounded-md hover:bg-white/10";

  return (
    <header className="sticky top-0 z-40 bg-ink text-white">
      <div className="overflow-hidden bg-red py-2 text-sm font-semibold">
        <p className="sr-only">{notices.join(". ")}</p>
        <div aria-hidden="true" className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {Array.from({ length: 8 }, () => notices).flat().map((n, i) => (
            <span key={i} className="flex items-center whitespace-nowrap">
              <span className="px-5">{n}</span>
              <span className="slant text-yellow">{"//"}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3" aria-label="ABMS home">
          <Image src="/logo.webp" alt="" width={60} height={60} loading="eager" />
          <span className="slant text-3xl">
            <span className="text-orange">{"//"}</span>ABMS
          </span>
        </Link>
        {plain ? (
          <Link href="/shop" className="btn min-h-11 border border-white/40 px-3 whitespace-nowrap max-[359px]:text-sm sm:px-4 hover:bg-white hover:text-ink">
            View products
          </Link>
        ) : (
          <>
            <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="py-3 font-medium hover:text-yellow">
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center">
              <Link href="/shop#search" aria-label="Search parts" className={icon}>
                <Search className="size-5" />
              </Link>
              <Link
                href="/cart"
                aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
                onClick={() => setOpen(false)}
                className={`${icon} relative`}
              >
                <ShoppingCart className="size-5" />
                {count > 0 && (
                  <span className="absolute top-0.5 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-red px-1 text-xs font-bold text-white">
                    {count}
                  </span>
                )}
              </Link>
              <button
                type="button"
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen(!open)}
                className={`${icon} lg:hidden`}
              >
                {open ? <X className="size-6" /> : <Menu className="size-6" />}
              </button>
            </div>
          </>
        )}
      </div>
      {open && !plain && (
        <nav id="mobile-nav" aria-label="Main" className="max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-white/15 lg:hidden">
          <ul className="wrap py-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="slant block border-b border-white/10 py-4 text-3xl">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
