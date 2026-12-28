import type { ReactNode } from "react";
import { MediaGallery } from "@/components/ui/MediaGallery";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { portfolioData, type ExternalLink, type MediaAsset } from "@/data/portfolioData";

export function Achievements() {
  const { achievements, certifications } = portfolioData;
  if (achievements.length + certifications.length === 0) return null;

  return (
    <Section id="achievements" title={certifications.length > 0 ? "Achievements and certifications" : "Achievements"} layout="split">
      <div className="space-y-12">
        {achievements.length > 0 ? (
          <Group title="Awards and scholarships" showTitle={certifications.length > 0}>
            {achievements.map((item) => (
              <Entry key={item.title} {...item} proofs={item.proof ? [item.proof] : []} />
            ))}
          </Group>
        ) : null}
        {certifications.length > 0 ? (
          <Group title="Certifications" showTitle>
            {certifications.map(({ issuer, ...item }) => (
              <Entry key={item.title} {...item} description={issuer} />
            ))}
          </Group>
        ) : null}
      </div>
    </Section>
  );
}

function Group({ title, showTitle, children }: { title: string; showTitle: boolean; children: ReactNode }) {
  return (
    <div>
      <h3 className={showTitle ? "mb-4 text-xl font-bold sm:text-2xl" : "sr-only"}>{title}</h3>
      <ul className="divide-y divide-line border-y border-line">{children}</ul>
    </div>
  );
}

interface EntryProps {
  title: string;
  description?: string;
  date?: string;
  link?: ExternalLink;
  proofs: MediaAsset[];
}

function Entry({ title, description, date, link, proofs }: EntryProps) {
  return (
    <li className="flex flex-col gap-5 py-6 sm:flex-row sm:items-start sm:justify-between">
      <div className="max-w-[48ch]">
        <h4 className="text-lg leading-snug font-semibold">{title}</h4>
        {description ? <p className="mt-1 text-soft">{description}</p> : null}
        {date ? <p className="mt-1 font-mono text-sm text-muted">{date}</p> : null}
        {link ? <TextLink href={link.href}>{link.label}</TextLink> : null}
      </div>
      <MediaGallery items={proofs} label={`Proof: ${title}`} collapsed />
    </li>
  );
}
