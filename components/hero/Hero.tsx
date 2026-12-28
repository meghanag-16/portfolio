import { ButtonLink } from "@/components/ui/ButtonLink";
import { portfolioData } from "@/data/portfolioData";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  const { person, projects, resume } = portfolioData;

  return (
    <section aria-label="Introduction" className="relative overflow-x-clip">
      <div className="container-page grid items-center gap-8 pt-10 pb-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-6 lg:py-8">
        <div className="hero-rise relative z-10 space-y-6">
          <p className="text-lg font-semibold">
            {person.name}
            <span className="mt-1 block text-base font-medium text-soft">{person.title}</span>
          </p>
          <h1 className="text-[clamp(2.6rem,1.6rem+4.3vw,5rem)] leading-[1.02] font-extrabold">{person.headline}</h1>
          <p className="max-w-[46ch] text-lg text-soft">{person.intro}</p>
          {person.availability ? <p className="font-medium">{person.availability}</p> : null}
          <div className="flex flex-wrap gap-3 pt-2">
            {projects.length > 0 ? <ButtonLink href="/#projects">See the projects</ButtonLink> : null}
            {resume ? (
              <ButtonLink href={resume.src} download={resume.fileName} variant="secondary">
                Download resume
              </ButtonLink>
            ) : (
              <ButtonLink href="/#contact" variant="secondary">
                Contact
              </ButtonLink>
            )}
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
