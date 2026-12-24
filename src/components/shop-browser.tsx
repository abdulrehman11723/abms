"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { activeCategories, bikeName, bikes, categoryName, products } from "@/lib/products";
import { Filter } from "./filter";
import { ProductGrid } from "./product-card";

type Priced = { price: number | null };

const sorters = {
  featured: () => 0,
  // Items with no price yet go last either way.
  low: (a: Priced, b: Priced) => (a.price ?? Infinity) - (b.price ?? Infinity) || 0,
  high: (a: Priced, b: Priced) => (b.price ?? 0) - (a.price ?? 0),
};

/** On a bike page `pageBike` is fixed. On a part page the bike comes from ?bike= in the address. */
export function ShopBrowser({ category, pageBike }: { category: string; pageBike: string }) {
  const params = useSearchParams();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<keyof typeof sorters>("featured");

  // Ignore values that match nothing, so a mistyped link still shows the parts.
  const param = params.get("bike") ?? "";
  const bike = pageBike || (bikeName(param) ? param : "");

  const href = (next: { bike: string; category: string }) => {
    if (next.category) return `/shop/${next.category}${next.bike ? `?bike=${next.bike}` : ""}`;
    return next.bike ? `/shop/${next.bike}` : "/shop";
  };

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = products
    .filter((p) => (!bike || p.bike === bike) && (!category || p.category === category))
    .filter((p) => {
      const text = `${p.title} ${categoryName(p.category)} ${bikeName(p.bike) ?? ""}`.toLowerCase();
      const compact = text.replace(/\s/g, "");
      return words.every((w) => text.includes(w) || compact.includes(w));
    })
    .sort(sorters[sort]);

  return (
    <>
      <div className="grid gap-3">
        <Filter name="bikes" options={[...bikes]} current={bike} hrefFor={(v) => href({ bike: v, category })} />
        <Filter name="parts" options={activeCategories} current={category} hrefFor={(v) => href({ bike, category: v })} />
      </div>
      <div className="mt-6 mb-8 flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
          <input
            id="search"
            type="search"
            aria-label="Search parts"
            placeholder="Search parts, e.g. shock 125"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="field pl-11"
          />
        </div>
        <select
          aria-label="Sort by"
          value={sort}
          onChange={(e) => setSort(e.target.value as keyof typeof sorters)}
          className="field sm:w-52"
        >
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
        <p role="status" className="text-muted sm:min-w-24 sm:text-right">
          {results.length} {results.length === 1 ? "product" : "products"}
        </p>
      </div>
      {results.length ? (
        <ProductGrid products={results} />
      ) : (
        <div className="py-12 text-center">
          <p className="text-lg">No parts match these filters.</p>
          <Link href="/shop" onClick={() => setQuery("")} className="btn mt-4 bg-red text-white hover:bg-red-dark">
            Show all parts
          </Link>
        </div>
      )}
    </>
  );
}
