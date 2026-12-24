import { textFile } from '../lib/text-file';
import { publishedPosts, publishedProjects } from '../lib/content';
import { site } from '../data/site';

export async function GET() {
  const posts = await publishedPosts();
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
    ...(await publishedProjects()).map((p) => line(p.data.title, `/projects/${p.id}.md`, p.data.description)),
    '',
    '## Blog',
    ...posts.map((p) => line(p.data.title, `/blog/${p.id}.md`, p.data.description)),
    '',
  ].join('\n');

  return textFile(body, 'text/plain');
}
