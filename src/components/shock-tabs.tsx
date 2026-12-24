"use client";

import { useState } from "react";
import { bikes, products } from "@/lib/products";
import { ProductGrid } from "./product-card";

const shockCategories = ["front-shocks", "rear-shocks", "shock-pumps", "springs"];

export function ShockTabs() {
  const [bike, setBike] = useState<string>("cg-125");
  return (
    <>
      <div role="group" aria-label="Choose your bike" className="mb-7 flex gap-2">
        {bikes.map((b) => (
          <button
            key={b.slug}
            type="button"
            aria-pressed={bike === b.slug}
            onClick={() => setBike(b.slug)}
            className="btn border border-line px-4 hover:border-ink aria-pressed:border-red aria-pressed:bg-red aria-pressed:text-white"
          >
            {b.name}
          </button>
        ))}
      </div>
      <ProductGrid products={products.filter((p) => p.bike === bike && p.price !== null && shockCategories.includes(p.category))} />
    </>
  );
}
