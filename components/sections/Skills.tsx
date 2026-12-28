import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolioData";

export function Skills() {
  const groups = portfolioData.skills.filter((group) => group.items.length > 0);
  if (groups.length === 0) return null;

  return (
    <Section id="skills" title="Skills" layout="split">
      <dl className="divide-y divide-line border-y border-line">
        {groups.map((group) => (
          <div key={group.name} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="font-semibold">{group.name}</dt>
            <dd className="font-mono text-sm leading-7 text-soft">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
