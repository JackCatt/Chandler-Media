/* Case study types and helpers that are safe to use in the browser
   (no file system access). */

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

/** "Financial services" -> "financial-services", for filter URLs. */
export const sectorSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  sectors: Sector[];
  summary: string;
  /** Vimeo link or number. Used ahead of YouTube if both are set. */
  vimeo?: string;
  youtubeId?: string;
  youtubeStart?: number;
  poster?: string;
  /** Which part of the poster to keep when it is cropped tall, e.g. "80% 50%". */
  posterPosition?: string;
  /** Optional silent MP4 (5-8 seconds) that plays when someone hovers the card. */
  previewClip?: string;
  duration?: string;
  featured: boolean;
  order: number;
  /** One or two sentences each: the scannable core of every case study. */
  challenge?: string;
  solution?: string;
  result?: string;
  quote?: string;
  quoteName?: string;
  quoteRole?: string;
  results: string[];
  deliverables: string[];
  body: string;
};

/** Everything a card needs, without the (long) story text. */
export type CaseStudySummary = Omit<CaseStudy, "body">;

export function toSummary(study: CaseStudy): CaseStudySummary {
  const summary: Partial<CaseStudy> = { ...study };
  delete summary.body;
  return summary as CaseStudySummary;
}

/** Sectors that at least one case study uses, in the standard order. */
export function usedSectors(studies: { sectors: Sector[] }[]): Sector[] {
  const used = new Set(studies.flatMap((s) => s.sectors));
  return SECTORS.filter((s) => used.has(s));
}

/** The poster to show before a film plays: our own image, else YouTube's. */
export function posterFor(c: { poster?: string; youtubeId?: string }): string | undefined {
  if (c.poster) return c.poster;
  if (c.youtubeId) return `https://i.ytimg.com/vi/${c.youtubeId}/maxresdefault.jpg`;
  return undefined;
}
