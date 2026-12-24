import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogBrowser } from "@/components/blog-browser";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageBanner } from "@/components/page-banner";
import { PostCard, postGrid, PostList } from "@/components/post-list";
import { posts, searchText } from "@/content/blog";
import { blogSchema, pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...pageSeo.blog, path: "/blog" });

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogSchema(posts)} />
      <PageBanner title="Bike care guides for Lahore" text="Simple advice on shocks, silencers, tuning and security from the ABMS workshop." image={null} />
      <div className="wrap pt-5 pb-16 sm:pb-24">
        <Breadcrumbs trail={[{ name: "Blog", path: "/blog" }]} />
        <div className="mt-6">
          {/* The filter reads the address bar, so the full list is served first for search engines. */}
          <Suspense fallback={<PostList posts={posts} headingLevel="h2" />}>
            <BlogBrowser
              grid={postGrid}
              items={posts.map((p) => ({ slug: p.slug, topic: p.topic, ...searchText(p), card: <PostCard post={p} headingLevel="h2" /> }))}
            />
          </Suspense>
        </div>
      </div>
    </>
  );
}
