import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { Footer } from "@/components/footer";
import { GoogleTag } from "@/components/google-tag";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { businessSchema, pageSeo } from "@/lib/seo";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import "./globals.css";

const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const condensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["800"],
  style: ["italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: pageSeo.home.title, template: `%s | ${site.name}` },
  description: pageSeo.home.description,
  verification: { google: site.googleVerification },
  openGraph: { siteName: site.name, type: "website", locale: "en_PK" },
};

export const viewport: Viewport = { themeColor: "#0e0d11" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-PK" className={`${barlow.variable} ${condensed.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd data={businessSchema} />
        <GoogleTag />
        <a
          href={whatsappUrl(`Assalam o Alaikum ${site.name}, I have a question.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed right-4 bottom-4 z-30 grid [body:has([data-own-chat])_&]:hidden size-14 place-items-center rounded-full bg-wa text-white shadow-lg hover:bg-wa-dark"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      </body>
    </html>
  );
}
