import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/*
  Case studies live in /content/case-studies, one Markdown file each.
  The file name becomes the URL: company-watch.md -> /case-studies/company-watch.
  See /content/case-studies/README.md for the fields you can use.
*/

export const SECTORS = [
  "Fintech",
  "Payments",
  "Lending",
  "Wealthtech",
  "Investment",
  "Financial services",
  "B2B software",
] as const;

export type Sector = (typeof SECTORS)[number];

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  sectors: Sector[];
  summary: string;
  youtubeId?: string;
  youtubeStart?: number;
  poster?: string;
  duration?: string;
  featured: boolean;
  order: number;
  quote?: string;
  quoteName?: string;
  quoteRole?: string;
  results: string[];
  deliverables: string[];
  body: string;
};

const DIR = path.join(process.cwd(), "content", "case-studies");

function load(file: string): CaseStudy {
  const slug = file.replace(/\.mdx?$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));

  for (const field of ["title", "client", "summary"]) {
    if (!data[field]) {
      throw new Error(`Case study "${file}" is missing "${field}" in its front matter.`);
    }
  }
  const sectors: string[] = data.sectors ?? [];
  for (const s of sectors) {
    if (!SECTORS.includes(s as Sector)) {
      throw new Error(
        `Case study "${file}" has an unknown sector "${s}". Use one of: ${SECTORS.join(", ")}.`
      );
    }
  }

  return {
    slug,
    title: data.title,
    client: data.client,
    sectors: sectors as Sector[],
    summary: data.summary,
    youtubeId: data.youtubeId || undefined,
    youtubeStart: data.youtubeStart ?? 0,
    poster: data.poster || undefined,
    duration: data.duration || undefined,
    featured: Boolean(data.featured),
    order: data.order ?? 999,
    quote: data.quote,
    quoteName: data.quoteName,
    quoteRole: data.quoteRole,
    results: data.results ?? [],
    deliverables: data.deliverables ?? [],
    body: content.trim(),
  };
}

export function getCaseStudies(): CaseStudy[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_") && f !== "README.md")
    .map(load)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getFeaturedCaseStudies(limit = 3): CaseStudy[] {
  const all = getCaseStudies();
  const featured = all.filter((c) => c.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getCaseStudies().find((c) => c.slug === slug);
}

/** The poster to show before a film plays: our own image, else YouTube's. */
export function posterFor(c: { poster?: string; youtubeId?: string }): string | undefined {
  if (c.poster) return c.poster;
  if (c.youtubeId) return `https://i.ytimg.com/vi/${c.youtubeId}/maxresdefault.jpg`;
  return undefined;
}
