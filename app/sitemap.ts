import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { allowIndexing } from "@/lib/metadata";
import { servicesContent } from "@/content/services";
import { work } from "@/content/work";

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com",
);

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) {
    return [];
  }

  const staticRoutes = [
    "",
    "/portfolio",
    "/services",
    "/blog",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: new URL(route, siteUrl).toString(),
    })),
    ...work.map((project) => ({
      url: new URL(`/portfolio/${project.slug}`, siteUrl).toString(),
    })),
    ...servicesContent.services.map((service) => ({
      url: new URL(`/services/${service.slug}`, siteUrl).toString(),
    })),
    ...posts.map((post) => ({
      url: new URL(`/blog/${post.slug}`, siteUrl).toString(),
      lastModified: post.updated ?? post.date,
    })),
  ];
}
