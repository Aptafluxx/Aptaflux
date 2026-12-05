import type { Metadata } from "next";

export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

type PageMetadataInput = {
  absoluteTitle?: boolean;
  canonical?: boolean;
  title: string;
  description: string;
  path?: string;
  siteName?: string;
};

export function createPageMetadata({
  absoluteTitle = false,
  canonical = false,
  title,
  description,
  path,
  siteName,
}: PageMetadataInput): Metadata {
  const pageUrl = path
    ? new URL(
        path,
        process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com",
      ).toString()
    : undefined;
  const openGraphUrl = canonical ? pageUrl : path;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    robots: {
      index: allowIndexing,
      follow: allowIndexing,
    },
    ...(canonical && pageUrl
      ? { alternates: { canonical: pageUrl } }
      : {}),
    openGraph: {
      title,
      description,
      type: "website",
      ...(siteName ? { siteName } : {}),
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
      ...(openGraphUrl ? { url: openGraphUrl } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
