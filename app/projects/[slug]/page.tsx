import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MediaGallery } from "@/components/ui/MediaGallery";
import { portfolioData } from "@/data/portfolioData";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioData.projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.find((item) => item.slug === slug);
  if (!project) return {};
  const images = project.cover ? [{ url: project.cover.src, alt: project.cover.alt }] : undefined;
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, images },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary, images },
  };
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-line py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-14 lg:py-14">
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const { projects } = portfolioData;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;

  return (
    <article className="container-page pt-8 pb-16 sm:pb-24">
      <Link href="/#projects" className="inline-flex min-h-11 items-center font-semibold text-cyan underline-offset-4 hover:underline">
        All projects
      </Link>

      <header className="mt-4 mb-10 max-w-3xl space-y-5">
        <h1 className="text-4xl font-extrabold sm:text-6xl">{project.title}</h1>
        {project.categories.length > 0 ? (
          <p className="font-mono text-sm text-muted">{project.categories.join(", ")}</p>
        ) : null}
        <p className="text-lg text-soft sm:text-xl">{project.summary}</p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {project.demo ? <ButtonLink href={project.demo}>Live demo</ButtonLink> : null}
          {project.github ? (
            <ButtonLink href={project.github} variant={project.demo ? "secondary" : "primary"}>
              GitHub
            </ButtonLink>
          ) : null}
          {project.otherLinks?.map((link) => (
            <ButtonLink key={link.href} href={link.href} variant="secondary">
              {link.label}
            </ButtonLink>
          ))}
          {!project.demo && project.availability ? <span className="text-sm text-soft">{project.availability}</span> : null}
        </div>
      </header>

      {project.video ? (
        <div id="demo" className="mb-14 scroll-mt-24">
          <video
            controls
            muted
            playsInline
            preload="none"
            poster={project.video.poster}
            aria-label={project.video.description}
            style={{ aspectRatio: project.video.aspect }}
            className="w-full rounded-xl border border-line bg-card"
          >
            <source src={project.video.src} type="video/mp4" />
          </video>
        </div>
      ) : null}

      {project.gallery.length > 0 ? (
        <section aria-label="Pictures" className="mb-14">
          <MediaGallery items={project.gallery} label={`Pictures of ${project.title}`} layout="wide" />
        </section>
      ) : null}

      <Block title="The problem">
        <p className="max-w-[68ch] text-lg text-soft">{project.problem}</p>
      </Block>

      {project.work.length > 0 ? (
        <Block title="What I did">
          <ul className="max-w-[68ch] list-disc space-y-3 pl-5 text-soft marker:text-muted">
            {project.work.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Block>
      ) : null}

      {project.decisions.length > 0 ? (
        <Block title="Decisions and reasons">
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {project.decisions.map((decision) => (
              <div key={decision.choice}>
                <dt className="font-semibold">{decision.choice}</dt>
                <dd className="mt-2 text-soft">{decision.reason}</dd>
              </div>
            ))}
          </dl>
        </Block>
      ) : null}

      <Block title="Why it mattered">
        <p className="max-w-[68ch] text-lg text-soft">{project.whyItMattered}</p>
      </Block>

      {project.metrics.length > 0 ? (
        <Block title="The numbers">
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end gap-1 bg-card p-5 sm:p-6 sm:last:odd:col-span-2">
                <dt className="text-sm text-soft">{metric.label}</dt>
                <dd className="text-2xl font-bold tracking-tight sm:text-3xl">{metric.value}</dd>
              </div>
            ))}
          </dl>
          {project.metricsNote ? <p className="mt-5 max-w-[68ch] text-sm text-muted">{project.metricsNote}</p> : null}
        </Block>
      ) : null}

      {project.stack.length > 0 ? (
        <Block title="Tech stack">
          <dl className="divide-y divide-line">
            {project.stack.map((group) => (
              <div key={group.area} className="grid gap-1 py-3 first:pt-0 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="font-semibold">{group.area}</dt>
                <dd className="font-mono text-sm leading-relaxed text-soft">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
          {project.architecture ? (
            <div className="mt-8">
              <MediaGallery items={[project.architecture]} label={`Architecture of ${project.title}`} layout="wide" />
            </div>
          ) : null}
        </Block>
      ) : null}

      {next ? (
        <nav aria-label="Next project" className="border-t border-line pt-10">
          <Link href={`/projects/${next.slug}`} className="group inline-block">
            <span className="block text-sm text-muted">Next project</span>
            <span className="text-2xl font-bold text-cyan underline-offset-4 group-hover:underline">{next.title}</span>
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
