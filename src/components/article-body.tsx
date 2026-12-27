import Image from "next/image";
import Link from "next/link";
import { ProductPhoto } from "@/components/product-photo";
import { richText } from "@/components/rich-text";
import { formatPrice, getProduct } from "@/lib/products";

export const headingId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const articleHeadings = (body: string) =>
  [...body.matchAll(/^## (.+)$/gm)].map(([, text]) => ({ text, id: headingId(text) }));

function Prices({ slugs }: { slugs: string[] }) {
  return (
    <table className="mt-6 w-full">
      <thead>
        <tr className="border-b-2 border-red text-left">
          <th scope="col" className="py-3 pr-4 font-semibold">Part</th>
          <th scope="col" className="py-3 text-right font-semibold">Price</th>
        </tr>
      </thead>
      <tbody>
        {slugs.map((slug) => {
          const p = getProduct(slug);
          if (!p) throw new Error(`Blog post uses an unknown product: ${slug}`);
          return (
            <tr key={slug} className="border-b border-line">
              <td className="py-3 pr-4"><Link href={`/products/${slug}`} className="hover:text-red">{p.title}</Link></td>
              <td className="py-3 text-right font-bold whitespace-nowrap">{formatPrice(p.price)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function Photos({ slugs }: { slugs: string[] }) {
  return (
    <ul className={slugs.length === 1 ? "mt-9 max-w-sm" : `mt-9 grid grid-cols-2 gap-4 ${slugs.length > 2 ? "sm:grid-cols-3" : ""}`}>
      {slugs.map((slug) => {
        const p = getProduct(slug);
        if (!p) throw new Error(`Blog post uses an unknown product: ${slug}`);
        return (
          <li key={slug} className="last:odd:not-first:max-sm:col-span-2">
            <Link href={`/products/${slug}`} className="group block">
              <span className="relative block aspect-square overflow-hidden rounded-xl bg-mist">
                <ProductPhoto product={p} alt={p.title} sizes="(min-width: 640px) 256px, 100vw" />
              </span>
              <span className="mt-2 block text-base leading-snug font-semibold group-hover:text-red">{p.title}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Renders the small markup described in content/blog/types.ts. */
export function ArticleBody({ body }: { body: string }) {
  return (
    <div className="text-lg leading-relaxed">
      {body.split(/\n\s*\n/).map((block, i) => {
        if (block.startsWith("### ")) return <h3 key={i} className="mt-9 text-2xl font-bold">{block.slice(4)}</h3>;
        if (block.startsWith("## ")) {
          const text = block.slice(3);
          return <h2 key={i} id={headingId(text)} className="slant mt-14 scroll-mt-32 text-3xl sm:text-4xl">{text}</h2>;
        }
        const prices = /^\{prices:(.+)\}$/.exec(block);
        if (prices) return <Prices key={i} slugs={prices[1].split(",")} />;
        const photos = /^\{photos:(.+)\}$/.exec(block);
        if (photos) return <Photos key={i} slugs={photos[1].split(",")} />;
        const image = /^\{image:([^|]+)\|(.+)\}$/.exec(block);
        if (image) return <Image key={i} src={image[1]} alt={image[2]} width={1200} height={675} sizes="(min-width: 1024px) 800px, 100vw" className="mt-9 h-auto w-full rounded-xl" />;
        const lines = block.split("\n");
        if (lines[0].startsWith("- "))
          return <ul key={i} className="mt-5 grid list-disc gap-2.5 pl-6 marker:text-red">{lines.map((l) => <li key={l}>{richText(l.slice(2))}</li>)}</ul>;
        if (/^\d+\. /.test(lines[0]))
          return <ol key={i} className="mt-5 grid list-decimal gap-2.5 pl-6 marker:font-bold marker:text-red">{lines.map((l) => <li key={l} className="pl-1">{richText(l.replace(/^\d+\. /, ""))}</li>)}</ol>;
        return <p key={i} className="mt-5 first:mt-0">{richText(block)}</p>;
      })}
    </div>
  );
}
