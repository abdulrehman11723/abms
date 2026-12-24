import Link from "next/link";

/** A row of links that scrolls sideways on phones. The first one clears the filter. */
export function Filter({ name, options, current, hrefFor }: {
  name: string;
  options: { slug: string; name: string }[];
  current: string;
  hrefFor: (value: string) => string;
}) {
  return (
    <nav aria-label={`Filter by ${name}`} className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {[{ slug: "", name: `All ${name}` }, ...options].map((o) => (
        <Link
          key={o.slug}
          href={hrefFor(o.slug)}
          scroll={false}
          aria-current={current === o.slug ? "true" : undefined}
          className="shrink-0 rounded-md border border-line px-4 py-2.5 font-medium hover:border-ink aria-[current]:border-red aria-[current]:bg-red aria-[current]:text-white"
        >
          {o.name}
        </Link>
      ))}
    </nav>
  );
}
