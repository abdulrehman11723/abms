import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="slant text-5xl sm:text-6xl">Cart</h1>
      <CartView />
    </div>
  );
}
