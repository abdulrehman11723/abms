"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { AddToCart } from "./add-to-cart";
import { OrderForm } from "./order-form";
import { QtyStepper } from "./qty-stepper";

export function BuyBox({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const isService = product.category === "services";
  return (
    <div className="mt-6 grid max-w-md gap-6">
      {!isService && (
        <div className="flex items-center gap-3">
          <QtyStepper qty={qty} onChange={setQty} label="Quantity" />
          <AddToCart slug={product.slug} title={product.title} qty={qty} />
        </div>
      )}
      <OrderForm lines={[{ product, qty }]} title={isService ? "Book this service" : "Order this part"} />
    </div>
  );
}
