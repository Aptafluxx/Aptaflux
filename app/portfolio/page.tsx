import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { CenteredPageHeader } from "@/components/ui/CenteredPageHeader";
import { Section } from "@/components/ui/Section";
import { WorkGrid } from "@/components/work/WorkGrid";
import { workPageContent } from "@/content/work";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: workPageContent.metadataTitle,
  description: workPageContent.metadataDescription,
  path: "/portfolio",
  canonical: true,
});

export default function WorkPage() {
  return (
    <>
      <CenteredPageHeader
        badge={workPageContent.pageHeading.badge}
        titleLineOne={workPageContent.pageHeading.title}
        titleLineTwo={workPageContent.pageHeading.accent}
        introduction={workPageContent.introduction}
      />
      <Section aria-label={workPageContent.ariaLabels.projects} tone="alt">
        <WorkGrid />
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
