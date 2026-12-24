import Image from "next/image";
import { imageSrc, type Product } from "@/lib/products";

/** Fills its parent, which must be positioned. Shows the logo when there is no photo. */
export function ProductPhoto({ product, alt, sizes, className = "" }: { product: Product; alt: string; sizes: string; className?: string }) {
  const photo = product.images[0];
  return photo ? (
    <Image src={imageSrc(photo)} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} />
  ) : (
    <Image src="/logo.webp" alt={alt} fill sizes={sizes} className={`object-contain p-[14%] ${className}`} />
  );
}
