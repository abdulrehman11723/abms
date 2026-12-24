"use client";

import { Check, ShoppingCart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { addToCart } from "@/lib/cart";

export function AddToCart({ slug, title, qty = 1 }: { slug: string; title: string; qty?: number }) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      aria-label={added ? `${title} added to cart` : `Add ${title} to cart`}
      onClick={() => {
        addToCart(slug, qty);
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1800);
      }}
      className="btn min-w-0 flex-1 bg-ink px-1 text-sm whitespace-nowrap min-[360px]:px-2 min-[360px]:text-base text-white hover:bg-red"
    >
      {added ? <Check className="hidden size-4.5 sm:block" /> : <ShoppingCart className="hidden size-4.5 sm:block" />}
      {added ? "Added" : "Add to cart"}
    </button>
  );
}
