import type { CollectionEntry } from 'astro:content';
import type { Block, Project } from '../data/projects';
import { site, bio, interests, links, playlists } from '../data/site';
import { NOTE } from './inline';

const abs = (path: string) => (/^https?:/.test(path) ? path : new URL(path, site.url).href);

/** Root-relative links and images become absolute, so the text still works when read away from the site. */
const absolutize = (md: string) =>
  md.replace(NOTE, ' ($1)').replace(/(\]\()(\/[^)\s]*)/g, (_m, open: string, path: string) => `${open}${abs(path)}`);

const blocks = (list: Block[]) =>
  list
    .map((b) => {
      if (b.type === 'p') return absolutize(b.text);
      if (b.type === 'list') return b.items.map((i) => `- ${absolutize(i)}`).join('\n');
      if (b.type === 'weeks') return b.alt;
      return (b.type === 'row' ? b.figures : [b]).map((f) => `![${f.alt}](${abs(f.src)})\n*${absolutize(f.caption)}*`).join('\n\n');
    })
    .join('\n\n');

export const projectMarkdown = (p: Project) => {
  const meta = [
    `Year: ${p.year}`,
    `Tags: ${p.tags.join(', ')}`,
    p.github && `Source: ${p.github}`,
    p.url && `Live: ${p.url}`,
    `Page: ${abs(`/projects/${p.slug}/`)}`,
  ].filter(Boolean);
  return [
    `# ${p.title}`,
    meta.join('  \n'),
    `> ${p.description}`,
    absolutize(p.longDescription),
    p.highlights.length ? `## Highlights\n\n${p.highlights.map((h) => `- ${absolutize(h)}`).join('\n')}` : '',
    ...(p.sections ?? []).map((s) => `## ${s.label}\n\n${blocks(s.blocks)}`),
  ]
    .filter(Boolean)
    .join('\n\n');
};

/** Post body without the MDX/HTML wrappers: figures turn into plain markdown images with their caption. */
export const postMarkdown = (post: CollectionEntry<'blog'>) => {
  const { title, description, date, tags } = post.data;
  const body = (post.body ?? '')
    .replace(/<figure[^>]*>\s*<img[^>]*?src="([^"]+)"[^>]*?alt="([^"]*)"[^>]*>\s*<figcaption>(.*?)<\/figcaption>\s*<\/figure>/gs, (_m, src: string, alt: string, cap: string) => `![${alt}](${abs(src)})\n*${cap}*\n`)
    .replace(/<\/?div[^>]*>/g, '')
    .replace(/^[ \t]+(?=!\[)/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  const meta = [
    `Published: ${date.toISOString().slice(0, 10)}`,
    tags.length ? `Tags: ${tags.join(', ')}` : '',
    `Page: ${abs(`/blog/${post.id}/`)}`,
  ].filter(Boolean);
  return [`# ${title}`, meta.join('  \n'), description ? `> ${description}` : '', absolutize(body)].filter(Boolean).join('\n\n');
};

export const aboutMarkdown = () =>
  [
    `# ${site.name}`,
    `${site.role} in ${site.location}`,
    ...bio.map(absolutize),
    `## Things I like\n\n${interests.map((i) => `- ${i}`).join('\n')}`,
    `## Music\n\nMy favorite playlists:\n\n${playlists.map((p) => `- [${p.name}](${p.href})${p.about ? `: ${p.about}` : ''}`).join('\n')}`,
    `## Elsewhere\n\n- Email: ${site.email}\n${links.map((l) => `- [${l.label}](${abs(l.href)})`).join('\n')}`,
  ].join('\n\n');
