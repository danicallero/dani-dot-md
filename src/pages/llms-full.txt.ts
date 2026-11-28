import { publishedPosts } from '../lib/posts';
import { projects } from '../data/projects';
import { site } from '../data/site';
import { aboutMarkdown, postMarkdown, projectMarkdown } from '../lib/markdown';

/** The whole site in one markdown file, for an agent that wants everything in a single request. */
export async function GET() {
  const posts = (await publishedPosts()).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  const body = [
    `# ${site.name} (${site.domain})`,
    `> ${site.description}`,
    aboutMarkdown(),
    ...[...projects].sort((a, b) => b.year - a.year).map(projectMarkdown),
    ...posts.map(postMarkdown),
  ].join('\n\n---\n\n');
  return new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
