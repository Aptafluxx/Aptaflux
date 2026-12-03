import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import {
  getPost,
  getRelated,
  posts,
  readingTime,
  type BlogBlock,
} from "@/content/blog";
import { servicesContent } from "@/content/services";
import { createPageMetadata } from "@/lib/metadata";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com",
);
const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

function getPostUrl(slug: string) {
  return new URL(`/blog/${slug}`, siteUrl).toString();
}

function getHeadingId(text: string, index: number) {
  const headingSlug = text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `section-${index + 1}-${headingSlug || "heading"}`;
}

function serializeJsonLd(value: Record<string, unknown>) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function renderBlock(block: BlogBlock, index: number, headingId?: string) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          className="pt-6 font-body text-h2 font-bold tracking-[-0.02em] text-highlight"
          id={headingId}
          key={`${block.type}-${index}`}
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          className="pt-4 font-body text-h3 font-bold tracking-[-0.02em]"
          key={`${block.type}-${index}`}
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p
          className="text-body leading-relaxed text-fg"
          key={`${block.type}-${index}`}
        >
          {block.text}
        </p>
      );
    case "quote":
      return (
        <blockquote
          className="border-l-2 border-brand bg-bg-alt px-5 py-4 text-body leading-relaxed text-muted"
          key={`${block.type}-${index}`}
        >
          {block.text}
        </blockquote>
      );
    case "ul":
    case "ol": {
      const items = block.items.map((item) => <li key={item}>{item}</li>);
      const className = `space-y-2 pl-6 text-body leading-relaxed text-fg marker:text-brand ${
        block.type === "ul" ? "list-disc" : "list-decimal"
      }`;

      return block.type === "ul" ? (
        <ul className={className} key={`${block.type}-${index}`}>
          {items}
        </ul>
      ) : (
        <ol className={className} key={`${block.type}-${index}`}>
          {items}
        </ol>
      );
    }
    case "callout":
      return (
        <aside
          className="rounded-lg border border-line bg-bg-raised p-5 sm:p-6"
          key={`${block.type}-${index}`}
        >
          <h3 className="font-body text-h3 font-bold tracking-[-0.02em]">
            {block.title}
          </h3>
          <p className="mt-2 text-body leading-relaxed text-muted">
            {block.text}
          </p>
        </aside>
      );
  }
}

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  props: BlogPostPageProps,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);

  if (!post || post.draft) {
    return createPageMetadata({
      title: "Blog",
      description: "Aptaflux blog posts.",
      path: new URL("/blog", siteUrl).toString(),
    });
  }

  const url = getPostUrl(post.slug);
  const metadata = createPageMetadata({
    title: post.title,
    description: post.description,
    path: url,
  });

  return {
    ...metadata,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: ["Aptaflux"],
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function BlogPostPage(props: BlogPostPageProps) {
  const { slug } = await props.params;
  const post = getPost(slug);

  if (!post || post.draft) {
    notFound();
  }

  const solution = servicesContent.services.find(
    (service) => service.slug === post.solution,
  );

  if (!solution) {
    throw new Error(`Missing service for blog post "${post.slug}".`);
  }

  const relatedPosts = getRelated(post.slug, 2);
  const headings = post.blocks.flatMap((block, index) =>
    block.type === "h2"
      ? [{ id: getHeadingId(block.text, index), index, text: block.text }]
      : [],
  );
  const headingIds = new Map(
    headings.map((heading) => [heading.index, heading.id]),
  );
  const postUrl = getPostUrl(post.slug);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Blog",
        item: new URL("/blog", siteUrl).toString(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: post.title,
        item: postUrl,
      },
    ],
  };
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    url: postUrl,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: {
      "@type": "Organization",
      name: "Aptaflux",
    },
    publisher: {
      "@type": "Organization",
      name: "Aptaflux",
    },
  };

  return (
    <>
      <PageHeader
        animateContent={false}
        breadcrumb={
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-small text-muted">
              <li>
                <Link className="transition-colors hover:text-fg" href="/blog">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg">
                {post.title}
              </li>
            </ol>
          </nav>
        }
        intro={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <time dateTime={post.date}>
              {dateFormatter.format(new Date(post.date))}
            </time>
            <span>{readingTime(post)} min read</span>
            <span className="rounded-full border border-line bg-bg-raised px-3 py-1 text-small text-fg">
              {post.category}
            </span>
          </div>
        }
        showRule={false}
        title={post.title}
        titleClassName="max-w-[24ch]"
      />

      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
        type="application/ld+json"
      />

      <Section aria-label="Article" tone="base">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,65ch)_16rem] lg:justify-center">
          <article className="w-full max-w-prose">
            <div className="space-y-6">
              {post.blocks.map((block, index) =>
                renderBlock(
                  block,
                  index,
                  block.type === "h2" ? headingIds.get(index) : undefined,
                ),
              )}
            </div>
          </article>
          {headings.length > 0 ? (
            <aside className="hidden self-start lg:sticky lg:top-28 lg:block">
              <nav aria-label="On this page">
                <h2 className="text-small font-semibold text-muted">
                  On this page
                </h2>
                <ul className="mt-4 space-y-3 border-l border-line pl-4">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        className="text-small leading-relaxed text-muted transition-colors hover:text-brand"
                        href={`#${heading.id}`}
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          ) : null}
        </div>
      </Section>

      <Section aria-label="Related solution" tone="alt">
        <Link
          className="group block rounded-lg focus-visible:outline-offset-4"
          href={`/services/${post.solution}`}
        >
          <Card className="flex items-center justify-between gap-6 p-6 transition-colors group-hover:border-brand sm:p-8">
            <div>
              <p className="text-small font-semibold text-muted">
                Explore this solution
              </p>
              <h2 className="mt-2 font-body text-h2 font-bold tracking-[-0.02em] transition-colors group-hover:text-brand">
                {solution.name}
              </h2>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className="shrink-0 text-brand transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              size={24}
            />
          </Card>
        </Link>
      </Section>

      {relatedPosts.length > 0 ? (
        <Section aria-label="Related posts" tone="base">
          <h2 className="mb-6 font-body text-h2 font-bold tracking-[-0.02em]">
            Related posts
          </h2>
          <ul>
            {relatedPosts.map((related) => (
              <li
                className="border-t border-line last:border-b"
                key={related.slug}
              >
                <Link
                  className="group flex items-center justify-between gap-5 py-5"
                  href={`/blog/${related.slug}`}
                >
                  <span>
                    <span className="block font-body text-h3 font-bold tracking-[-0.02em] transition-colors group-hover:text-brand">
                      {related.title}
                    </span>
                    <span className="mt-2 block text-body leading-relaxed text-muted">
                      {related.description}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="shrink-0 text-brand transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    size={22}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <CtaBand />
    </>
  );
}
