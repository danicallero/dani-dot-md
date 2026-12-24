import { coverOf, type Post, type Project } from './content';
import { shortDate } from './dates';
import { readingTime } from './reading-time';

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

/** What every list, card and link between pages shows of a post or a project. */
const entry = (e: Post | Project, date: string): Entry => ({
  href: `/${e.collection}/${e.id}/`,
  name: e.id,
  title: e.data.title,
  desc: e.data.description ?? '',
  date,
  time: readingTime(e.body),
  image: coverOf(e),
});

export const projectEntry = (p: Project) => entry(p, String(p.data.year));
export const postEntry = (p: Post) => entry(p, shortDate(p.data.date));
