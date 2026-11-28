import { publishedPosts } from '../../lib/posts';
import { postMarkdown } from '../../lib/markdown';

export async function getStaticPaths() {
  return (await publishedPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET = ({ props }: { props: { post: Parameters<typeof postMarkdown>[0] } }) =>
  new Response(postMarkdown(props.post), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
