import Image from "next/image";
import { imageSrc } from "@/lib/products";

export function PageBanner({ title, text, image }: { title: string; text: string; image: string | null }) {
  return (
    <div className="relative isolate overflow-hidden bg-ink text-white">
      {image && <div className="absolute inset-y-0 right-0 -z-10 w-full sm:w-3/5">
        <Image src={imageSrc(image)} alt="" fill sizes="(min-width: 640px) 60vw, 100vw" loading="eager" className="object-cover opacity-40 sm:opacity-80" />
        <div className="absolute inset-0 bg-linear-to-r from-ink to-transparent" />
      </div>}
      <div className="wrap py-12 sm:py-20">
        <h1 className="slant text-5xl sm:text-7xl">{title}</h1>
        <p className="mt-4 max-w-md text-lg text-white/90">{text}</p>
      </div>
    </div>
  );
}
