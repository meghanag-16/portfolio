import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  /** "split" puts the title in a side column on wide screens. */
  layout?: "stacked" | "split";
}

export function Section({ id, title, children, layout = "stacked" }: SectionProps) {
  const headingId = `${id}-title`;
  const heading = (
    <h2 id={headingId} className="text-3xl font-bold sm:text-4xl">
      {title}
    </h2>
  );

  return (
    <section id={id} aria-labelledby={headingId} className="container-page scroll-mt-20 py-12 sm:py-16">
      {layout === "split" ? (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">{heading}</div>
          <Reveal>{children}</Reveal>
        </div>
      ) : (
        <>
          <div className="mb-10">{heading}</div>
          {children}
        </>
      )}
    </section>
  );
}
