import { MediaGallery } from "@/components/ui/MediaGallery";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/TagList";
import { portfolioData } from "@/data/portfolioData";

export function Experience() {
  const { experience } = portfolioData;
  if (experience.length === 0) return null;

  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-12 border-l border-line-strong pl-6 sm:pl-10">
        {experience.map((item) => {
          const tall = item.proofLayout === "tall" && item.proofs.length > 0;
          return (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-6 size-3 -translate-x-1/2 rounded-full border-2 border-cyan bg-ink sm:-left-10"
              />
              <Reveal className={tall ? "grid gap-6 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:gap-12" : "space-y-4"}>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold sm:text-2xl">{item.role}</h3>
                    {item.organisation ? <p className="mt-1 text-soft">{item.organisation}</p> : null}
                    {item.period ? <p className="mt-1 font-mono text-sm text-muted">{item.period}</p> : null}
                  </div>
                  {item.summary ? <p className="max-w-[68ch] text-soft">{item.summary}</p> : null}
                  {item.points.length > 0 ? (
                    <ul className="max-w-[68ch] list-disc space-y-2 pl-5 text-soft marker:text-muted">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                  <TagList items={item.tags} label={`Topics of the role ${item.role}`} />
                </div>
                <MediaGallery items={item.proofs} label={`Proof of work: ${item.role}`} layout={tall ? "single" : "thumbs"} />
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
