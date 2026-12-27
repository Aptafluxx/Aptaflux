import { ProjectCard } from "@/components/work/ProjectCard";
import { HomeScrollReveal } from "@/components/sections/HomeScrollReveal";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";
import { work } from "@/content/work";

export function FeaturedWork() {
  const content = homeContent.work;

  return (
    <Section
      aria-label={content.eyebrow}
      eyebrow={content.eyebrow}
      title={content.title}
      titleContent={
        <HomeScrollReveal as="span">{content.title}</HomeScrollReveal>
      }
      tone="base"
    >
      <div className="grid auto-rows-fr gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {work
          .filter((project) => project.featured)
          .map((project, index) => (
            <HomeScrollReveal
              className="h-full"
              delay={0.5 + index * 0.08}
              key={project.slug}
            >
              <ProjectCard
                index={index}
                project={project}
                reveal={false}
              />
            </HomeScrollReveal>
          ))}
      </div>
    </Section>
  );
}
