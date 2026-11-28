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
    '## Pages',
    line('About', '/about/'),
    line('Projects', '/projects/'),
    line('Blog', '/blog/'),
    '',
    '## Projects',
    ...projects.map((p) => line(p.title, `/projects/${p.slug}/`, p.description)),
    '',
    '## Blog',
    ...posts.map((p) => line(p.data.title, `/blog/${p.id}/`, p.data.description)),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
