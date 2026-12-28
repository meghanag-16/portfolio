import { ProjectGrid, type ProjectCardData } from "@/components/projects/ProjectGrid";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolioData";

export function Projects() {
  if (portfolioData.projects.length === 0) return null;

  const cards: ProjectCardData[] = portfolioData.projects.map(
    ({ slug, title, categories, summary, tags, headlineMetric, github, demo, availability, otherLinks, cover, video }) => ({
      slug,
      title,
      categories,
      summary,
      tags,
      headlineMetric,
      github,
      demo,
      availability,
      otherLinks,
      cover,
      hasVideo: video !== undefined,
    }),
  );

  return (
    <Section id="projects" title="Projects">
      <ProjectGrid projects={cards} />
    </Section>
  );
}
