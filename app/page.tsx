import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { HomeSections } from "@/components/sections/HomeSections";
import { homeContent } from "@/content/home";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";
import { isRealSocialUrl } from "@/lib/social-links";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com";

export const metadata: Metadata = createPageMetadata({
  absoluteTitle: true,
  title: "Aptaflux | Websites, mobile apps and business platforms",
  description:
    "Aptaflux is a multi-service agency that builds custom websites, mobile apps and business platforms for clients worldwide that help win more customers and run operations with less effort.",
  path: "/",
});

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.brand,
    url: siteUrl,
    logo: new URL("/brand/logo-mark.svg", siteUrl).toString(),
    email: site.email,
    sameAs: site.socials
      .filter(({ href }) => isRealSocialUrl(href))
      .map(({ href }) => href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homeContent.faq.items.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: {
                "@type": "Answer",
                text: answer,
              },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <div className="home-page-panels">
        <HomeSections />
        <CtaBand
          title={homeContent.cta.title}
          text={homeContent.cta.intro}
          buttonLabel={homeContent.cta.action}
          secondaryButtonLabel={homeContent.cta.secondaryAction}
        />
      </div>
    </>
  );
}
