import { projects } from '../../data/projects';
import { projectMarkdown } from '../../lib/markdown';

export const getStaticPaths = () => projects.map((project) => ({ params: { slug: project.slug }, props: { project } }));

export const GET = ({ props }: { props: { project: (typeof projects)[number] } }) =>
  new Response(projectMarkdown(props.project), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
