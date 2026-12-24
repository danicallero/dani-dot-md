import { textFile } from '../../lib/text-file';
import { publishedProjects, type Project } from '../../lib/content';
import { projectMarkdown } from '../../lib/markdown';

export const getStaticPaths = async () => (await publishedProjects()).map((project) => ({ params: { slug: project.id }, props: { project } }));

export const GET = ({ props }: { props: { project: Project } }) =>
  textFile(projectMarkdown(props.project), 'text/markdown');
