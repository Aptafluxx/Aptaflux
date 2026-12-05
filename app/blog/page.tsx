import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogPostList } from "@/components/blog/BlogPostList";
import { CtaBand } from "@/components/sections/CtaBand";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { posts, readingTime } from "@/content/blog";
import { createPageMetadata } from "@/lib/metadata";

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});
const blogUrl = new URL(
  "/blog",
  process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com",
).toString();

export function generateMetadata(): Metadata {
  return {
    ...createPageMetadata({
      title: "Blog",
      description: "Aptaflux blog posts.",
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
      <PageHeader
        accent="websites and apps"
        accentUpright
        animateContent={false}
        intro="Plain-language guides on websites, apps and how we work, for business owners planning a project."
        showRule={false}
        title="Notes on building websites and apps that work for business"
        titleClassName="max-w-[26ch]"
      />

      {featuredPost ? (
        <>
          <Section aria-label="Featured post" className="!pt-0" tone="base">
            <p className="mb-4 text-small font-semibold text-brand">
              Featured post
            </p>
            <Link
              className="group block rounded-lg focus-visible:outline-offset-4"
              href={`/blog/${featuredPost.slug}`}
            >
              <Card className="p-6 transition-colors group-hover:border-brand sm:p-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-muted">
                  <span className="font-semibold text-brand">
                    {featuredPost.category}
                  </span>
                  <span>
                    {dateFormatter.format(new Date(featuredPost.date))}
                  </span>
                  <span>{readingTime(featuredPost)} min read</span>
                </div>
                <h2 className="mt-4 font-body text-h2 font-bold tracking-[-0.02em] transition-colors group-hover:text-brand">
                  {featuredPost.title}
                </h2>
                <p className="mt-3 max-w-[70ch] text-body leading-relaxed text-muted">
                  {featuredPost.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand">
                  Read post
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    size={18}
                  />
                </span>
              </Card>
            </Link>
          </Section>

          {otherPosts.length > 0 ? (
            <Section aria-label="All posts" tone="alt">
              <BlogPostList
                posts={otherPosts}
                showCategoryFilter={posts.length >= 6}
              />
            </Section>
          ) : null}
        </>
      ) : (
        <Section aria-label="Blog posts" tone="alt">
          <div className="rounded-lg border border-line bg-bg-raised p-6 sm:p-8">
            <p className="text-body leading-relaxed text-muted">
              No published posts yet.
            </p>
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}
