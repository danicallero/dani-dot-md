import { publishedPosts } from '../lib/posts';
import { projects } from '../data/projects';
import { site } from '../data/site';

export async function GET() {
  const posts = (await publishedPosts()).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  const line = (title: string, path: string, desc?: string) =>
    `- [${title}](${site.url}${path})${desc ? `: ${desc}` : ''}`;

  const body = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    'Every page below is plain markdown. The whole site in one file: ' + `${site.url}/llms-full.txt`,
    '',
    '## Pages',
    line('About', '/about.md'),
    line('Projects (HTML index)', '/projects/'),
    line('Blog (HTML index)', '/blog/'),
    line('RSS feed', '/rss.xml'),
    '',
    '## Projects',
    ...projects.map((p) => line(p.title, `/projects/${p.slug}.md`, p.description)),
    '',
    '## Blog',
    ...posts.map((p) => line(p.data.title, `/blog/${p.id}.md`, p.data.description)),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
