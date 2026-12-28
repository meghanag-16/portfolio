import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolioData";

export function About() {
  const { about, person } = portfolioData;
  if (about.paragraphs.length === 0) return null;

  return (
    <Section id="about" title="About" layout="split">
      <div className={person.portrait ? "grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]" : undefined}>
        {person.portrait ? (
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-card">
            <Image src={person.portrait.src} alt={person.portrait.alt} fill sizes="(min-width: 768px) 320px, 90vw" className="object-cover" />
          </div>
        ) : null}
        <div className="max-w-[62ch] space-y-5 text-lg text-soft">
          {about.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? "text-xl leading-relaxed text-text sm:text-2xl" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
