import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { HomeScrollReveal } from "@/components/sections/HomeScrollReveal";
import { HomeSections } from "@/components/sections/HomeSections";
import { homeContent } from "@/content/home";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";
import { isRealSocialUrl } from "@/lib/social-links";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aptaflux.com";

export const metadata: Metadata = createPageMetadata({
  absoluteTitle: true,
  title: "Aptaflux | Websites, automation and applications",
  description:
    "Aptaflux designs and builds websites, automations, and applications that help businesses attract customers, reduce manual work, and streamline operations.",
  path: "/",
  canonical: true,
});

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.brand,
    url: siteUrl,
    logo: new URL("/icon.png", siteUrl).toString(),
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
        <HomeScrollReveal className="home-cta-reveal">
          <CtaBand
            title={homeContent.cta.title}
            text={homeContent.cta.intro}
            buttonLabel={homeContent.cta.action}
            secondaryButtonLabel={homeContent.cta.secondaryAction}
          />
        </HomeScrollReveal>
      </div>
    </>
  );
}
