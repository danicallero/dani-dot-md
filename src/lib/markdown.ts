import { site, bio, interests, links } from '../data/site';
import type { Post, Project } from './content';
import { authorsOf, namesOf } from './authors';
import { NOTE } from './inline';
import { mediaPath } from './media.mjs';
import { livePlaylists } from './playlists';

const abs = (path: string) => (/^https?:/.test(path) ? path : new URL(path, site.url).href);

/** Root-relative links and images become absolute, so the text still works when read away from the site. */
const absolutize = (md: string) =>
  md.replace(NOTE, ' ($1)').replace(/(\]\()(\/[^)\s]*)/g, (_m, open: string, path: string) => `${open}${abs(path)}`);

/** What was written, with the whole address of each picture and link, and without components. */
const bodyMarkdown = ({ body = '', collection, id }: Post | Project) =>
  absolutize(
    body
      .replace(/(!\[[^\]]*\]\()([^)\s#]+)(?:#\w+)?\)/g, (_m, open: string, src: string) => `${open}${mediaPath(src, collection, id)})`)
      .replace(/<(?:Waits|Weeks) alt="([^"]*)" \/>/g, '$1')
      .trim(),
  );

const page = (entry: Post | Project, facts: (string | false | undefined)[], extra = '') => {
  const { title, description, tags } = entry.data;
  const meta = [...facts, tags.length > 0 && `Tags: ${tags.join(', ')}`, `Page: ${abs(`/${entry.collection}/${entry.id}/`)}`].filter(Boolean);
  return [`# ${title}`, meta.join('  \n'), description && `> ${description}`, extra, bodyMarkdown(entry)].filter(Boolean).join('\n\n');
};

export const projectMarkdown = (p: Project) => {
  const { year, github, url, highlights } = p.data;
  return page(
    p,
    [`Year: ${year}`, github && `Source: ${github}`, url && `Live: ${url}`],
    highlights.length ? `## Highlights\n\n${highlights.map((h) => `- ${absolutize(h)}`).join('\n')}\n\n## About` : '',
  );
};

export const postMarkdown = (post: Post) => page(post, [`By: ${namesOf(authorsOf(post.data.authors))}`, `Published: ${post.data.date.toISOString().slice(0, 10)}`]);

export const aboutMarkdown = async () =>
  [
    `# ${site.name}`,
    `${site.role} in ${site.location}`,
    ...bio.map(absolutize),
    `## Things I like\n\n${interests.map((i) => `- ${i}`).join('\n')}`,
    `## Music\n\nMy favorite playlists:\n\n${(await livePlaylists()).map((p) => `- [${p.name}](${p.href})${p.about ? `: ${p.about}` : ''}`).join('\n')}`,
    `## Elsewhere\n\n- Email: ${site.email}\n${links.map((l) => `- [${l.label}](${abs(l.href)})`).join('\n')}`,
  ].join('\n\n');
