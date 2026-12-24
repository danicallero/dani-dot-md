import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';
import { mediaPath, mustExist } from './media.mjs';

export type Post = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;

const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src);

/** Drafts only show up under `astro dev`. Media names become paths under /public. */
const published = async <C extends CollectionKey>(collection: C): Promise<CollectionEntry<C>[]> => {
  const entries = await getCollection(collection, ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.map((entry) => {
    const path = (src?: string) => src && mustExist(mediaPath(src, collection, entry.id), `${collection}/${entry.id}`);
    const gallery = entry.data.gallery.map((g) => ({ ...g, src: path(g.src)!, poster: path(g.poster) }));
    return { ...entry, data: { ...entry.data, gallery, share: path(entry.data.share) } } as CollectionEntry<C>;
  });
};

/** Newest first. */
export const publishedPosts = async () => (await published('blog')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

/** Newest year first, and each year in its own order. */
export const publishedProjects = async () =>
  (await published('projects')).sort((a, b) => b.data.year - a.data.year || a.data.order - b.data.order || a.id.localeCompare(b.id));

/** The gallery in the shape the page shows it. */
export const galleryOf = ({ data }: Post | Project) => data.gallery.map((g) => ({ ...g, type: isVideo(g.src) ? ('video' as const) : ('image' as const) }));

/** The thumbnail: the first picture of the gallery, or else the first one in the text. */
export const coverOf = (entry: Post | Project): string | undefined => {
  const inText = entry.body?.match(/!\[[^\]]*\]\(([^)\s#]+)/)?.[1];
  return entry.data.gallery.find((g) => !isVideo(g.src))?.src ?? (inText && mediaPath(inText, entry.collection, entry.id));
};
