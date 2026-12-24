import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody, articleHeadings } from "@/components/article-body";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Faqs } from "@/components/faqs";
import { JsonLd } from "@/components/json-ld";
import { PostList } from "@/components/post-list";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { formatDate, getPost, posts, relatedPosts } from "@/content/blog";
import { articleSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const meta = pageMetadata({ ...post, path: `/blog/${post.slug}`, image: post.image });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.published, modifiedTime: post.updated ?? post.published },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const contents = (
    <ol className="grid gap-1">
      {[...articleHeadings(post.body), { id: "questions", text: "Common questions" }].map((h) => (
        <li key={h.id}><a href={`#${h.id}`} className="block py-1.5 hover:text-red">{h.text}</a></li>
      ))}
    </ol>
  );

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <article>
        <header className="bg-ink text-white">
          <div className="wrap grid items-center gap-x-14 gap-y-8 py-10 sm:py-14 lg:grid-cols-2">
            <div>
              <Link href={`/blog?category=${post.topic}`} className="font-semibold text-yellow hover:underline">{post.topicName}</Link>
              <h1 className="slant mt-3 text-[clamp(2.5rem,5vw,4rem)]">{post.h1}</h1>
              <p className="mt-6 text-white/80">
                By {site.name}, <time dateTime={post.updated ?? post.published}>{formatDate(post.updated ?? post.published)}</time>, {post.minutes} min read
              </p>
            </div>
            <Image src={post.image} alt={post.imageAlt} width={1200} height={675} preload sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full rounded-xl" />
          </div>
        </header>
        <div className="wrap pt-5"><Breadcrumbs trail={[{ name: "Blog", path: "/blog" }, { name: post.h1, path: `/blog/${post.slug}` }]} /></div>
        <div className="wrap grid gap-x-16 pt-8 pb-16 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="max-w-3xl min-w-0">
            <div className="rounded-xl bg-cream p-5 sm:p-7">
              <p className="text-xl font-bold">Short answer</p>
              <p className="mt-2 text-lg">{post.answer}</p>
            </div>
            <details className="mt-5 rounded-xl bg-mist px-5 py-4 lg:hidden">
              <summary className="cursor-pointer py-1 text-lg font-semibold">In this guide</summary>
              <div className="mt-3">{contents}</div>
            </details>
            <div className="mt-9"><ArticleBody body={post.body} /></div>
          </div>
          <aside className="mt-12 lg:mt-0">
            <div className="grid gap-9 lg:sticky lg:top-36 lg:max-h-[calc(100dvh-10rem)] lg:overflow-y-auto">
              <nav aria-label="In this guide" className="hidden lg:block">
                <p className="slant mb-3 text-2xl">In this guide</p>
                {contents}
              </nav>
              <div className="rounded-xl bg-ink p-5 text-white">
                <p className="slant text-2xl text-yellow">Parts in this guide</p>
                <ul className="mt-2">
                  {post.shopLinks.map((c) => (
                    <li key={c.slug}><Link href={`/shop/${c.slug}`} className="block border-b border-white/15 py-2.5 hover:text-yellow">{c.name}</Link></li>
                  ))}
                </ul>
                <a
                  href={whatsappUrl(`Assalam o Alaikum ${site.name}, I read your guide "${post.h1}" and I have a question: `)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-5 w-full bg-wa hover:bg-wa-dark"
                >
                  <WhatsAppIcon /> Ask ABMS
                </a>
              </div>
            </div>
          </aside>
        </div>
      </article>
      <div id="questions" className="scroll-mt-28"><Faqs items={post.faqs} /></div>
      <section className="wrap py-16 sm:py-24">
        <SectionHeading title="Read next" href="/blog" linkLabel="All guides" />
        <PostList posts={relatedPosts(post)} />
      </section>
    </>
  );
}
