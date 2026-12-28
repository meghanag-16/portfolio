import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { portfolioData } from "@/data/portfolioData";

export function Education() {
  const { education, contact } = portfolioData;
  if (education.length === 0) return null;

  return (
    <Section id="education" title="Education" layout="split">
      <ul className="space-y-8">
        {education.map((item) => (
          <li key={`${item.institution}-${item.qualification}`}>
            <h3 className="text-xl font-bold sm:text-2xl">{item.qualification}</h3>
            <p className="mt-1 text-soft">{[item.institution, item.location].filter(Boolean).join(", ")}</p>
            {item.period ? <p className="mt-1 font-mono text-sm text-muted">{item.period}</p> : null}
            {item.score ? <p className="mt-1 font-mono text-sm text-muted">{item.score}</p> : null}
          </li>
        ))}
      </ul>
      {contact.leetcode ? (
        <p className="mt-6">
          <TextLink href={contact.leetcode}>Problem solving on LeetCode</TextLink>
        </p>
      ) : null}
    </Section>
  );
}
