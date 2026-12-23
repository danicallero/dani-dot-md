import { textFile } from '../../lib/text-file';
import { projects } from '../../data/projects';
import { projectMarkdown } from '../../lib/markdown';

export const getStaticPaths = () => projects.map((project) => ({ params: { slug: project.slug }, props: { project } }));

export const GET = ({ props }: { props: { project: (typeof projects)[number] } }) =>
  textFile(projectMarkdown(props.project), 'text/markdown');
