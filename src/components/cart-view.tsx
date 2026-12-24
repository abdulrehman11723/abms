"use client";

import { Trash2 } from "lucide-react";
import Link from "next/link";
import { clearCart, setQty, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { OrderForm } from "./order-form";
import { ProductPhoto } from "./product-photo";
import { QtyStepper } from "./qty-stepper";

export function CartView() {
  const { lines } = useCart();

  if (!lines.length) {
    return (
      <div className="mt-8 rounded-lg bg-mist px-6 py-16 text-center">
        <p className="text-lg">Your cart is empty.</p>
        <Link href="/shop" className="btn mt-5 bg-red text-white hover:bg-red-dark">Shop parts</Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
      <div>
        <ul className="border-t border-line">
          {lines.map(({ product, qty }) => (
            <li key={product.slug} className="flex gap-4 border-b border-line py-5">
              <div className="relative h-30 w-24 shrink-0 overflow-hidden rounded-md bg-coal">
                <ProductPhoto product={product} alt="" sizes="96px" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <Link href={`/products/${product.slug}`} className="text-lg font-medium hover:text-red">{product.title}</Link>
                  <p className="text-lg font-bold">{product.price === null ? "Price on WhatsApp" : formatPrice(product.price * qty)}</p>
                </div>
                {product.price !== null && <p className="text-muted">{formatPrice(product.price)} each</p>}
                <div className="mt-3 flex items-center gap-3">
                  <QtyStepper qty={qty} onChange={(n) => setQty(product.slug, n)} label={`Quantity of ${product.title}`} />
                  <button type="button" onClick={() => setQty(product.slug, 0)} aria-label={`Remove ${product.title}`} className="grid size-11 place-items-center rounded-md text-muted hover:bg-mist hover:text-red">
                    <Trash2 className="size-5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <button type="button" onClick={clearCart} className="mt-3 py-2 text-muted underline underline-offset-4 hover:text-red">
          Empty cart
        </button>
      </div>
      <OrderForm lines={lines} title="Your details" fromCart />
    </div>
  );
}
