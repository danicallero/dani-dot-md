import type { APIRoute, GetStaticPaths } from 'astro';
import { publishedPosts } from '../../lib/posts';
import { shortDate } from '../../lib/dates';
import { projects, coverOf } from '../../data/projects';
import { site } from '../../data/site';
import { renderOg, type OgCard } from '../../lib/og';

const portrait = '/avatar.jpg';

// One share image per page, generated at build time and served from /og/<page>.png.
// BaseLayout points each page at its own; add a page here and it gets a card.
export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await publishedPosts();
  // "Title: subtitle" reads better as a big title with the second half underneath.
  const split = (title: string, fallback?: string) => {
    const i = title.indexOf(': ');
    if (title.length <= 56 || i < 0) return { title, subtitle: fallback };
    const tail = title.slice(i + 2);
    return { title: title.slice(0, i), subtitle: tail.charAt(0).toUpperCase() + tail.slice(1) };
  };
  const firstStill = (gallery?: { type: string; src: string; caption?: string }[]) => gallery?.find((g) => g.type === 'image');

  const postCover = (post: (typeof posts)[number]) => post.data.share ?? firstStill(post.data.gallery)?.src ?? portrait;
  const cards: Record<string, OgCard> = {
    index: { title: site.name, subtitle: site.role, images: [portrait] },
    about: { meta: 'About', title: site.name, subtitle: site.role, images: [portrait] },
    projects: { title: 'Projects', subtitle: "Software I've written, mostly for HackUDC.", images: projects.slice(0, 2).map((p) => p.share ?? coverOf(p) ?? portrait) },
    blog: { title: 'Blog', subtitle: 'Notes on events and software.', images: posts.slice(0, 2).map(postCover) },
  };

  for (const p of projects) {
    cards[`projects/${p.slug}`] = { meta: String(p.year), title: p.title, subtitle: p.description, images: [p.share ?? coverOf(p) ?? portrait] };
  }

  for (const post of posts) {
    cards[`blog/${post.id}`] = {
      meta: shortDate(post.data.date),
      ...split(post.data.title, post.data.description),
      images: [postCover(post)],
    };
  }

  return Object.entries(cards).map(([path, card]) => ({ params: { path }, props: { card } }));
};

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderOg(props.card as OgCard), {
    headers: { 'Content-Type': 'image/png' },
  });
