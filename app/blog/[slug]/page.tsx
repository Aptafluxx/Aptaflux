import { ReadingProgress } from "@/components/blog/ReadingProgress";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActiveTableOfContents } from "@/components/blog/ActiveTableOfContents";
import { PostMeta } from "@/components/blog/PostMeta";
import { PostRow } from "@/components/blog/PostRow";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import {
  getPost,
  getRelated,
  posts,
  type BlogBlock,
} from "@/content/blog";
import { servicesContent } from "@/content/services";
import { serviceNavigation } from "@/content/serviceNavigation";
import { workPageContent } from "@/content/work";
import { createPageMetadata } from "@/lib/metadata";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com",
);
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
          className="mt-14 mb-4 font-body text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-fg [&+h3]:mt-0 md:text-[28px]"
          id={headingId}
          key={`${block.type}-${index}`}
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          className="mt-8 mb-2 font-body text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] [&+h3]:mt-0"
          key={`${block.type}-${index}`}
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p
          className="mb-5 text-[17px] leading-[1.75] text-fg"
          key={`${block.type}-${index}`}
        >
          {block.text}
        </p>
      );
    case "quote":
      return (
        <blockquote
          className="my-6 border-l-[3px] border-brand bg-bg-alt px-5 py-4 text-[17px] leading-[1.75] text-muted [[data-theme=dark]_&]:border-accent not-italic"
          key={`${block.type}-${index}`}
        >
          {block.text}
        </blockquote>
      );
    case "ul":
    case "ol": {
      const items = block.items.map((item) => <li key={item}>{item}</li>);
      const className = `mb-5 space-y-2 pl-6 text-[17px] leading-[1.75] text-fg marker:text-brand ${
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
          className="my-6 rounded-lg border border-line border-l-[3px] border-l-brand bg-bg-raised p-5 sm:p-6 [[data-theme=dark]_&]:border-l-accent"
          key={`${block.type}-${index}`}
        >
          <h3 className="font-body text-h3 font-bold tracking-[-0.02em]">
            {block.title}
          </h3>
          <p className="mt-2 text-[17px] leading-[1.75] text-muted">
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
  const seoTitle = post.seoTitle ?? post.title;
  const metadata = createPageMetadata({
    title: seoTitle,
    description: post.description,
    path: url,
  });

  return {
    ...metadata,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: seoTitle,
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
      title: seoTitle,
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
  const solutionNavigation = serviceNavigation.find(
    (item) => item.href === `/services/${post.solution}`,
  );

  if (!solutionNavigation) {
    throw new Error(`Missing service navigation for "${post.solution}".`);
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
    headline: post.seoTitle ?? post.title,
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
      <ReadingProgress />
      <div className="[&>section]:!pb-12 md:[&>section]:!pb-12">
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
          intro={<PostMeta post={post} showAuthor />}
          showRule={false}
          title={post.title}
          titleClassName="max-w-[24ch] text-balance"
        />
      </div>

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
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,66ch)_16rem] lg:gap-16">
          <article className="w-full max-w-[66ch]">
            <div>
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
              <ActiveTableOfContents items={headings} />
            </aside>
          ) : null}
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 rounded-[24px] bg-bg-alt p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <h2 className="font-body text-[28px] font-bold tracking-[-0.02em]">
              {solution.name}
            </h2>
            <p className="mt-2 text-body leading-relaxed text-muted">
              {solutionNavigation.tagline}
            </p>
            <p className="mt-4 text-body leading-relaxed text-fg">
              See what&apos;s included, how we start and what you get.
            </p>
          </div>
          <Button
            className="w-full !rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:w-auto"
            href={`/services/${post.solution}`}
          >
            See {solution.name}
          </Button>
        </div>
      </Section>

      {relatedPosts.length > 0 ? (
        <Section aria-label="Keep reading" tone="alt">
          <h2 className="mb-4 font-body text-[28px] font-bold tracking-[-0.02em]">
            Keep reading
          </h2>
          <ul>
            {relatedPosts.map((related) => (
              <li
                className="last:border-b last:border-line"
                key={related.slug}
              >
                <PostRow post={related} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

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
