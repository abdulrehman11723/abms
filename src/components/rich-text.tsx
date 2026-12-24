import Link from "next/link";
import type { ReactNode } from "react";

/** Turns **bold** and [links](/path) in a text into elements. */
export function richText(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!link) return part;
    const className = "border-b-2 border-red font-semibold hover:text-red";
    return link[2].startsWith("/") ? (
      <Link key={i} href={link[2]} className={className}>{link[1]}</Link>
    ) : (
      <a key={i} href={link[2]} target="_blank" rel="noopener" className={className}>{link[1]}</a>
    );
  });
}
