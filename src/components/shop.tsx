import { Suspense } from "react";
import { products } from "@/lib/products";
import { ProductGrid } from "./product-card";
import { ShopBrowser } from "./shop-browser";

/** The filters read the address bar, so the plain product list is served first for search engines. */
export function Shop({ category = "", bike = "" }: { category?: string; bike?: string }) {
  const list = products.filter((p) => (!category || p.category === category) && (!bike || p.bike === bike));
  return (
    <div className="wrap py-8 sm:py-12">
      <Suspense fallback={<ProductGrid products={list} />}>
        <ShopBrowser category={category} pageBike={bike} />
      </Suspense>
    </div>
  );
}
