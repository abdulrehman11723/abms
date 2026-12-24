"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { topics } from "@/content/blog/types";
import { Filter } from "./filter";

type Item = { slug: string; topic: string; title: string; rest: string; card: ReactNode };

/** The cards arrive ready-made from the server, so the posts themselves are not sent to the browser. */
export function BlogBrowser({ items, grid }: { items: Item[]; grid: string }) {
  const param = useSearchParams().get("category") ?? "";
  // Ignore values that match nothing, so a mistyped link still shows the guides.
  const topic = topics.some((t) => t.slug === param) ? param : "";
  const [query, setQuery] = useState("");

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (text: string) => {
    const compact = text.replace(/\s/g, "");
    return words.every((w) => text.includes(w) || compact.includes(w));
  };
  const results = items
    .filter((i) => (!topic || i.topic === topic) && matches(`${i.title} ${i.rest}`))
    .sort((a, b) => Number(matches(b.title)) - Number(matches(a.title)));

  return (
    <>
      <Filter name="guides" options={[...topics]} current={topic} hrefFor={(v) => (v ? `/blog?category=${v}` : "/blog")} />
      <div className="mt-4 mb-10 flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            aria-label="Search guides"
            placeholder="Search guides, e.g. chain noise"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="field pl-11"
          />
        </div>
        <p role="status" className="text-muted sm:min-w-24 sm:text-right">
          {results.length} {results.length === 1 ? "guide" : "guides"}
        </p>
      </div>
      {results.length ? (
        <ul className={grid}>{results.map((i) => <li key={i.slug}>{i.card}</li>)}</ul>
      ) : (
        <div className="py-12 text-center">
          <p className="text-lg">No guides match your search.</p>
          <Link href="/blog" scroll={false} onClick={() => setQuery("")} className="btn mt-4 bg-red text-white hover:bg-red-dark">
            Show all guides
          </Link>
        </div>
      )}
    </>
  );
}
