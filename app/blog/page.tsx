import type { Metadata } from "next";
import Link from "next/link";
import { BlogArrowCircle } from "@/components/blog/BlogArrowCircle";
import { BlogPostList } from "@/components/blog/BlogPostList";
import { PostMeta } from "@/components/blog/PostMeta";
import { CtaBand } from "@/components/sections/CtaBand";
import { Card } from "@/components/ui/Card";
import { CenteredPageHeader } from "@/components/ui/CenteredPageHeader";
import { Section } from "@/components/ui/Section";
import { posts } from "@/content/blog";
import { workPageContent } from "@/content/work";
import { createPageMetadata } from "@/lib/metadata";

const blogUrl = new URL(
  "/blog",
  process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com",
).toString();

export function generateMetadata(): Metadata {
  return {
    ...createPageMetadata({
      title: "Blog: guides on websites and apps",
      description:
        "Plain-language guides on websites, apps and how we work, for business owners planning a project.",
      path: blogUrl,
    }),
    alternates: {
      canonical: blogUrl,
    },
  };
}

export default function BlogPage() {
  const [featuredPost, ...otherPosts] = posts;

  return (
    <>
      <div className="[&_h1]:[text-wrap:balance]">
        <CenteredPageHeader
          badge="Our blog"
          titleLineOne="Notes on websites and apps"
          titleLineTwo="that work for business"
          introduction="Plain-language guides on websites, apps and how we work, for business owners planning a project."
        />
      </div>

      <Section aria-label="Blog posts" tone="alt">
        {featuredPost ? (
          <>
            <Link
              className="group block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              href={`/blog/${featuredPost.slug}`}
            >
              <Card className="card-tint border p-8 transition-colors duration-150 group-hover:border-brand [[data-theme=dark]_.group:hover_&]:border-accent group-focus-visible:border-brand [[data-theme=dark]_.group:focus-visible_&]:border-accent motion-reduce:transition-none md:p-10">
                <PostMeta post={featuredPost} />
                <h2 className="mt-5 max-w-[60ch] font-body text-[clamp(2rem,4vw,2.5rem)] font-bold leading-tight tracking-[-0.02em] text-fg transition-colors group-hover:text-brand [[data-theme=dark]_.group:hover_&]:text-accent group-focus-visible:text-brand [[data-theme=dark]_.group:focus-visible_&]:text-accent motion-reduce:transition-none">
                  {featuredPost.title}
                </h2>
                <p className="mt-3 max-w-[60ch] text-body leading-relaxed text-muted">
                  {featuredPost.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-3 font-semibold text-brand">
                  <span>Read post</span>
                  <BlogArrowCircle />
                </span>
              </Card>
            </Link>

            {otherPosts.length > 0 ? (
              <div className="mt-12">
                <h2 className="mb-4 font-body text-[28px] font-bold tracking-[-0.02em]">
                  More articles
                </h2>
                <BlogPostList
                  posts={otherPosts}
                  showCategoryFilter={posts.length >= 6}
                />
              </div>
            ) : null}
          </>
        ) : (
          <div className="rounded-lg border border-line bg-bg-raised p-6 sm:p-8">
            <p className="text-body leading-relaxed text-muted">
              No published posts yet.
            </p>
          </div>
        )}
      </Section>

      <div className="home-page-panels">
        <CtaBand
          title={workPageContent.closing.title}
          text={workPageContent.closing.text}
          buttonLabel={workPageContent.closing.primaryLabel}
          secondaryButtonLabel={workPageContent.closing.secondaryLabel}
          secondaryHref={workPageContent.closing.secondaryHref}
        />
      </div>
    </>
  );
}
