import Link from "next/link";
import { bikeName, formatPrice, type Product } from "@/lib/products";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";
import { AddToCart } from "./add-to-cart";
import { ProductPhoto } from "./product-photo";
import { WhatsAppIcon } from "./whatsapp-icon";

export function ProductCard({ product }: { product: Product }) {
  const bike = bikeName(product.bike);
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-coal">
        <ProductPhoto
          product={product}
          alt=""
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
          className="transition-transform duration-300 group-hover:scale-105"
        />
        {bike && (
          <span className="absolute top-2 left-2 rounded bg-yellow px-2 py-0.5 text-sm font-bold text-ink">{bike}</span>
        )}
      </div>
      <h3 className="mt-4 text-base leading-snug font-semibold sm:text-lg">
        <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 group-hover:text-red">
          {product.title}
        </Link>
      </h3>
      <p className="mt-1 mb-4 text-lg font-bold text-red">{formatPrice(product.price)}</p>
      <div className="relative z-10 mt-auto flex gap-2">
        <AddToCart slug={product.slug} title={product.title} />
        <a
          href={whatsappUrl(orderMessage([{ product, qty: 1 }]))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buy ${product.title} on WhatsApp`}
          className="grid size-12 shrink-0 place-items-center rounded-md bg-wa text-white hover:bg-wa-dark"
        >
          <WhatsAppIcon />
        </a>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
      {products.map((p) => (
        <li key={p.slug} className="grid min-w-0 grid-cols-1">
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
