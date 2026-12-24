import { textFile } from '../lib/text-file';
import { publishedPosts, publishedProjects } from '../lib/content';
import { site } from '../data/site';
import { aboutMarkdown, postMarkdown, projectMarkdown } from '../lib/markdown';

/** The whole site in one markdown file, for an agent that wants everything in a single request. */
export async function GET() {
  const body = [
    `# ${site.name} (${site.domain})`,
    `> ${site.description}`,
    await aboutMarkdown(),
    ...(await publishedProjects()).map(projectMarkdown),
    ...(await publishedPosts()).map(postMarkdown),
  ].join('\n\n---\n\n');
  return textFile(body + '\n', 'text/plain');
}
