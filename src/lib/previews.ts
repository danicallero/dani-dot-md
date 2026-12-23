import { publishedPosts } from './posts';
import { shortDate } from './dates';
import { projects, coverOf } from '../data/projects';
import external from '../data/link-previews.json';

/** What the card of a link shows. `image` is a path under /public. */
export interface Preview {
  title: string;
  text: string;
  meta: string;
  image?: string;
}

/** Every page with a card, by its path without the last slash. */
export const pagePreviews = async (): Promise<Record<string, Preview>> => ({
  ...Object.fromEntries(
    projects.map((p) => [`/projects/${p.slug}`, { title: p.title, text: p.description, meta: `Project, ${p.year}`, image: coverOf(p) }]),
  ),
  ...Object.fromEntries(
    (await publishedPosts()).map(({ id, data }) => [
      `/blog/${id}`,
      { title: data.title, text: data.description ?? '', meta: `Blog, ${shortDate(data.date)}`, image: data.gallery?.find((g) => g.type === 'image')?.src },
    ]),
  ),
});

/** The site's own pages, with a small copy of their picture, and the outside links saved by scripts/link-previews.mjs. */
export const allPreviews = async (): Promise<Record<string, Preview>> => ({
  ...Object.fromEntries(
    Object.entries(await pagePreviews()).map(([path, p]) => [path, { ...p, image: p.image && `/previews${path}.webp` }]),
  ),
  ...external,
});
