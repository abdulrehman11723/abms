import Image from "next/image";
import Link from "next/link";
import { formatDate, type Post } from "@/content/blog";

type Heading = "h2" | "h3";

export const postGrid = "grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3";

export function PostCard({ post: p, headingLevel: Heading = "h3" }: { post: Post; headingLevel?: Heading }) {
  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-xl bg-mist">
        <Image
          src={p.image}
          alt={p.imageAlt}
          width={1200}
          height={675}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <p className="mt-4 font-semibold text-red">{p.topicName}</p>
      <Heading className="slant mt-1 text-3xl group-hover:text-red">
        <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.h1}</Link>
      </Heading>
      <p className="mt-3 line-clamp-3">{p.answer}</p>
      <p className="mt-3 text-muted">
        <time dateTime={p.published}>{formatDate(p.published)}</time>, {p.minutes} min read
      </p>
    </article>
  );
}

export function PostList({ posts, headingLevel }: { posts: Post[]; headingLevel?: Heading }) {
  return (
    <ul className={postGrid}>
      {posts.map((p) => <li key={p.slug}><PostCard post={p} headingLevel={headingLevel} /></li>)}
    </ul>
  );
}
