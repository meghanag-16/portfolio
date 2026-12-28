import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolioData";
import { getSiteUrl } from "@/lib/site";

/** Stays empty until the address of the site is known, because a sitemap needs full addresses. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = getSiteUrl();
  if (!url) return [];
  const paths = ["/", ...portfolioData.projects.map((project) => `/projects/${project.slug}`)];
  return paths.map((path) => ({ url: new URL(path, url).href }));
}
