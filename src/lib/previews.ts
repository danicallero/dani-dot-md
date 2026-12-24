import { coverOf, publishedPosts, publishedProjects } from './content';
import { shortDate } from './dates';
import { linkPreviews } from './link-previews';
import { site } from '../data/site';

/** What the card of a link shows. `image` is a path under /public, or the address of the picture on another site. */
export interface Preview {
  title: string;
  text: string;
  meta: string;
  image?: string;
}

/** Every page with a card, by its path without the last slash. */
export const pagePreviews = async (): Promise<Record<string, Preview>> => ({
  ...Object.fromEntries(
    (await publishedProjects()).map((p) => [`/projects/${p.id}`, { title: p.data.title, text: p.data.description, meta: `Project, ${p.data.year}`, image: coverOf(p) }]),
  ),
  ...Object.fromEntries(
    (await publishedPosts()).map((p) => [`/blog/${p.id}`, { title: p.data.title, text: p.data.description ?? '', meta: `Blog, ${shortDate(p.data.date)}`, image: coverOf(p) }]),
  ),
});

const page = (title: string, text: string, key: string): Preview => ({ title, text, meta: site.domain, image: `/og/${key}.png` });

/** The pages that aren't a post or a project, and the files in the footer. */
const rest = (entries: Record<string, Preview>): Record<string, Preview> => ({
  '/': page(site.name, site.description, 'index'),
  '/projects': page('Projects', "Things I've made, most of them for HackUDC.", 'projects'),
  '/blog': page('Blog', 'Long posts about the things that have kept me busy for months, mostly HackUDC.', 'blog'),
  '/about': page('About', 'Who I am, some photos, the music I listen to and the things I like.', 'about'),
  '/rss.xml': { title: 'RSS', text: 'Add it to your reader and new posts will get to you by themselves.', meta: 'Feed' },
  '/daniel-callero-public-key.asc': { title: 'PGP key', text: 'My public key, to send me something only I can read.', meta: 'File' },
  '/projects/hackos/media/film.mp4': { title: 'The hackOS launch film', text: '76 seconds, in Spanish.', meta: 'Video', image: '/projects/hackos/media/film-poster.webp' },
  '/blog/organizing-an-event-for-600-people/slides-es.pdf': {
    title: 'The slides of the talk',
    text: 'In Spanish, 2.9 MB.',
    meta: 'PDF',
    image: '/blog/organizing-an-event-for-600-people/media/share.webp',
  },
  '/llms-full.txt': { title: 'The whole site', text: 'Every page in a single file of plain text.', meta: 'Markdown' },
  ...Object.fromEntries(
    [...Object.entries(entries), ['/about', { title: 'About' }] as const].map(([path, { title }]) => [`${path}.md`, { title, text: 'This page as plain text.', meta: 'Markdown' }]),
  ),
});

/** The site's own pages, with a small copy of their picture, and the links to other sites, whose pictures stay where they are. */
export const allPreviews = async (): Promise<Record<string, Preview>> => {
  const entries = await pagePreviews();
  return {
    ...rest(entries),
    ...Object.fromEntries(
      Object.entries(entries).map(([path, p]) => [path, { ...p, image: p.image && `/previews${path}.webp` }]),
    ),
    ...(await linkPreviews()),
  };
};
