import Image from "next/image";
import Link from "next/link";
import { formatPrice, getProduct } from "@/lib/products";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";
import { SectionHeading } from "./section-heading";

/** The prices are also drawn on these pictures. When a tuning price changes in products.ts, change the picture too. */
const posters = [
  { bike: "CD 70", src: "/tuning-cd-70.webp", width: 702, height: 1241, services: ["cd-70-tuning", "cd-70-general-tuning"] },
  { bike: "CG 125", src: "/tuning-cg-125.webp", width: 704, height: 1256, services: ["cg-125-tuning", "cg-125-general-tuning"] },
];

export function Services() {
  return (
    <section className="bg-ink py-16 text-white sm:py-24">
      <div className="wrap">
        <SectionHeading title="Our services" text="Tuning for CD 70 and CG 125 at our workshop in Lahore. Choose your bike and book on WhatsApp." href="/shop/services" linkLabel="All services" />
        <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8">
          {posters.map((p) => (
            <li key={p.src} className="grid content-start overflow-hidden rounded-xl bg-coal lg:grid-cols-2">
              <Image
                src={p.src}
                alt={`Mechanics tuning a ${p.bike}, with the prices of regular and general tuning`}
                width={p.width}
                height={p.height}
                sizes="(min-width: 1024px) 300px, 50vw"
                className="h-auto w-full lg:h-full lg:object-cover"
              />
              <div className="flex flex-col justify-center p-3 sm:p-6">
                <h3 className="slant text-3xl text-yellow sm:text-5xl">{p.bike} tuning</h3>
                <ul className="mt-2 sm:mt-4">
                  {p.services.map((slug) => {
                    const service = getProduct(slug);
                    if (!service) throw new Error(`Unknown service: ${slug}`);
                    return (
                      <li key={slug} className="border-t border-white/20 py-4">
                        <Link href={`/products/${slug}`} className="font-semibold hover:text-yellow sm:text-lg">{service.title.replace(`${p.bike} `, "")}</Link>
                        <p className="text-2xl font-bold sm:text-3xl">{formatPrice(service.price)}</p>
                        <a
                          href={whatsappUrl(orderMessage([{ product: service, qty: 1 }]))}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Book ${service.title} on WhatsApp`}
                          className="btn mt-3 w-full bg-wa hover:bg-wa-dark"
                        >
                          Book now
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
