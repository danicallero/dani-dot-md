import type { CollectionEntry } from 'astro:content';
import { coverOf, type Project } from '../data/projects';
import { shortDate } from './dates';
import { projectReadingTime, readingTime } from './reading-time';

/** One row of a list of projects or posts. */
export interface Entry {
  href: string;
  /** Unique key for the shared-element transition into the page. */
  name: string;
  title: string;
  desc: string;
  date: string;
  time: string;
  image?: string;
}

export const projectEntry = (p: Project): Entry => ({
  href: `/projects/${p.slug}/`,
  name: p.slug,
  title: p.title,
  desc: p.description,
  date: String(p.year),
  time: projectReadingTime(p),
  image: coverOf(p),
});

export const postEntry = ({ id, data, body }: CollectionEntry<'blog'>): Entry => ({
  href: `/blog/${id}/`,
  name: id,
  title: data.title,
  desc: data.description,
  date: shortDate(data.date),
  time: readingTime(body ?? ''),
  image: data.gallery?.find((g) => g.type === 'image')?.src,
});
