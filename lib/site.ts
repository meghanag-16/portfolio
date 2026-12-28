import { portfolioData, type PortfolioData } from "@/data/portfolioData";

export interface NavItem {
  id: string;
  label: string;
}

/** Only sections that have something to show appear in the page and in the menu. */
export function getNavItems(data: PortfolioData = portfolioData): NavItem[] {
  const sections: (NavItem & { visible: boolean })[] = [
    { id: "about", label: "About", visible: data.about.paragraphs.length > 0 },
    { id: "projects", label: "Projects", visible: data.projects.length > 0 },
    { id: "experience", label: "Experience", visible: data.experience.length > 0 },
    { id: "achievements", label: "Achievements", visible: data.achievements.length + data.certifications.length > 0 },
    { id: "skills", label: "Skills", visible: data.skills.length > 0 },
    { id: "education", label: "Education", visible: data.education.length > 0 },
    { id: "contact", label: "Contact", visible: true },
  ];
  return sections.filter((section) => section.visible).map(({ id, label }) => ({ id, label }));
}

export function isPdf(src: string): boolean {
  return src.toLowerCase().endsWith(".pdf");
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

/** Address of the published site: the one in the data file, or the one Vercel provides during a build. */
export function getSiteUrl(): string | undefined {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return portfolioData.site.url ?? (vercelHost ? `https://${vercelHost}` : undefined);
}
