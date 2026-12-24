import Link from "next/link";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "./json-ld";

/** The last item is the current page. */
export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  const full = [{ name: "Home", path: "/" }, ...trail];
  return (
    <>
      <JsonLd data={breadcrumbSchema(full)} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap gap-x-2 text-muted">
          {full.map((t, i) => (
            <li key={t.path} className="flex gap-x-2 py-1">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === full.length - 1 ? <span aria-current="page">{t.name}</span> : <Link href={t.path} className="hover:text-red">{t.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
