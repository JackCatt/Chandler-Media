/* Where a film is hosted. Vimeo is used if both are set. */
export type Film = {
  /** A Vimeo link or number. Unlisted films need the whole link, e.g. https://vimeo.com/123/abc. */
  vimeo?: string;
  youtubeId?: string;
  /** Seconds to skip at the start. */
  start?: number;
};

export const hasFilm = (f: Film) => Boolean(f.vimeo || f.youtubeId);

/** The address of the player, set to start straight away. */
export function playerUrl({ vimeo, youtubeId, start = 0 }: Film): string | undefined {
  if (vimeo) {
    const match = vimeo.match(/^(?:https?:\/\/(?:www\.)?vimeo\.com\/)?(\d+)(?:\/([0-9a-z]+))?/i);
    if (!match) throw new Error(`"${vimeo}" isn't a Vimeo link or number.`);
    const [, id, listedKey] = match;
    const hash = listedKey ?? vimeo.match(/[?&]h=([0-9a-z]+)/i)?.[1];
    const key = hash ? `h=${hash}&` : "";
    return `https://player.vimeo.com/video/${id}?${key}autoplay=1&playsinline=1&dnt=1&title=0&byline=0&portrait=0${start ? `#t=${start}s` : ""}`;
  }
  if (youtubeId) {
    return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1&start=${start}`;
  }
  return undefined;
}
