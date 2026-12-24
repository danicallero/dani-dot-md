import { textFile } from '../../lib/text-file';
import { publishedPosts } from '../../lib/content';
import { postMarkdown } from '../../lib/markdown';

export async function getStaticPaths() {
  return (await publishedPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET = ({ props }: { props: { post: Parameters<typeof postMarkdown>[0] } }) =>
  textFile(postMarkdown(props.post), 'text/markdown');
