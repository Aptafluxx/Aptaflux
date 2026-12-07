import { posts } from "@/content/blog";
import { servicesContent } from "@/content/services";
import { site } from "@/content/site";
import { work } from "@/content/work";
import { allowIndexing } from "@/lib/metadata";

export const dynamic = "force-static";

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com",
);

const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

const llmsContent = [
  "# Aptaflux",
  "> Aptaflux is a multi-service agency that builds custom-coded websites, mobile apps (Flutter) and business platforms for clients worldwide.",
  "",
  `We work from a written scope first, share preview links while building, and clients own their code and accounts. Contact: ${site.email}.`,
  "",
  "## Services",
  `- [Services overview](${absoluteUrl("/services")}): what we build and how we work`,
  ...servicesContent.services.map(
    (service) =>
      `- [${service.name}](${absoluteUrl(`/services/${service.slug}`)}): ${service.shortDescription}`,
  ),
  "",
  "## Portfolio",
  ...work.map(
    (project) =>
      `- [${project.name}](${absoluteUrl(`/portfolio/${project.slug}`)}): Portfolio project (not client work)`,
  ),
  "",
  "## Blog",
  ...posts.map(
    (post) =>
      `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.description}`,
  ),
  "",
  "## Company",
  `- [About](${absoluteUrl("/about")})`,
  `- [Contact](${absoluteUrl("/contact")})`,
  `- [Privacy](${absoluteUrl("/privacy")})`,
  `- [Terms](${absoluteUrl("/terms")})`,
].join("\n");

export function GET() {
  return new Response(allowIndexing ? llmsContent : "", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
