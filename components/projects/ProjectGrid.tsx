"use client";

import Image from "next/image";
import Link from "next/link";
import * as m from "framer-motion/m";
import { useState } from "react";
import { TagList } from "@/components/ui/TagList";
import { TextLink } from "@/components/ui/TextLink";
import type { Project, ProjectCategory } from "@/data/portfolioData";

export type ProjectCardData = Pick<
  Project,
  | "slug"
  | "title"
  | "categories"
  | "summary"
  | "tags"
  | "headlineMetric"
  | "github"
  | "demo"
  | "availability"
  | "otherLinks"
  | "cover"
> & { hasVideo: boolean };

type Filter = "All" | ProjectCategory;
const filterOrder: ProjectCategory[] = ["AI/ML", "Data Engineering", "Full Stack", "Libraries"];

/** Bento rhythm on a twelve column grid: wide, narrow, narrow, wide. An odd last card fills its row. */
function fillsRow(index: number, count: number): boolean {
  return count % 2 === 1 && index === count - 1;
}

function columnClass(index: number, count: number): string {
  if (fillsRow(index, count)) return "lg:col-span-12";
  const position = index % 4;
  return position === 0 || position === 3 ? "lg:col-span-7" : "lg:col-span-5";
}

export function ProjectGrid({ projects }: { projects: ProjectCardData[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const available = filterOrder.filter((category) => projects.some((project) => project.categories.includes(category)));
  const filters: Filter[] = ["All", ...available];
  const visible = filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className={`min-h-11 rounded-xl border px-4 text-sm font-semibold transition-colors ${
              filter === option ? "border-cyan bg-cyan text-ink" : "border-line-strong text-cyan hover:border-cyan"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {`${visible.length} ${visible.length === 1 ? "project" : "projects"} shown`}
      </p>
      <ul className="grid gap-5 lg:grid-cols-12">
        {visible.map((project, index) => (
          <m.li
            key={`${filter}-${project.slug}`}
            data-reveal
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            className={columnClass(index, visible.length)}
          >
            <ProjectCard project={project} fullWidth={fillsRow(index, visible.length)} />
          </m.li>
        ))}
      </ul>
    </>
  );
}

function ProjectCard({ project, fullWidth }: { project: ProjectCardData; fullWidth: boolean }) {
  const { slug, title, summary, tags, headlineMetric, github, demo, availability, otherLinks = [], cover, hasVideo } = project;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors focus-within:border-line-strong hover:border-line-strong ${
        fullWidth ? "lg:flex-row" : ""
      }`}
    >
      {cover ? (
        <div
          style={{ background: cover.background }}
          className={`relative aspect-[16/9] shrink-0 overflow-hidden border-b border-line ${fullWidth ? "lg:aspect-auto lg:w-1/2 lg:border-r lg:border-b-0" : "lg:aspect-auto lg:h-72"}`}>
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
            className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-7">
        <h3 className="text-2xl font-bold">
          {/* The link covers the whole card. The links below sit above it. */}
          <Link href={`/projects/${slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-cyan">
            {title}
          </Link>
        </h3>
        <p className="text-soft">{summary}</p>
        {headlineMetric ? (
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <strong className="text-xl font-bold">{headlineMetric.value}</strong>
            <span className="text-sm text-soft">{headlineMetric.label}</span>
          </p>
        ) : null}
        <TagList items={tags} label={`Technology used in ${title}`} />
        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-6 self-start pt-1">
          {github ? (
            <TextLink href={github} context={`repository of ${title}`}>
              GitHub
            </TextLink>
          ) : null}
          {demo ? (
            <TextLink href={demo} context={`of ${title}`}>
              Live demo
            </TextLink>
          ) : null}
          {hasVideo ? (
            <TextLink href={`/projects/${slug}#demo`} context={`of ${title}`}>
              Video demo
            </TextLink>
          ) : null}
          {otherLinks.map((link) => (
            <TextLink key={link.href} href={link.href}>
              {link.label}
            </TextLink>
          ))}
          {!demo && availability ? <span className="text-sm text-muted">{availability}</span> : null}
        </div>
      </div>
    </article>
  );
}
