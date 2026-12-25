import type { APIRoute, GetStaticPaths } from 'astro';
import { coverOf, publishedPosts, publishedProjects, type Post, type Project } from '../../lib/content';
import { shortDate } from '../../lib/dates';
import { site } from '../../data/site';
import { authorsOf } from '../../lib/authors';
import { renderOg, type OgCard } from '../../lib/og';

const portrait = '/avatar.jpg';

// One share image per page, generated at build time and served from /og/<page>.png.
// BaseLayout points each page at its own; add a page here and it gets a card.
export const getStaticPaths: GetStaticPaths = async () => {
  const [posts, projects] = await Promise.all([publishedPosts(), publishedProjects()]);
  // "Title: subtitle" reads better as a big title with the second half underneath.
  const split = (title: string, fallback?: string) => {
    const i = title.indexOf(': ');
    if (title.length <= 56 || i < 0) return { title, subtitle: fallback };
    const tail = title.slice(i + 2);
    return { title: title.slice(0, i), subtitle: tail.charAt(0).toUpperCase() + tail.slice(1) };
  };
  const picture = (entry: Post | Project) => entry.data.share ?? coverOf(entry) ?? portrait;

  const cards: Record<string, OgCard> = {
    index: { title: site.name, subtitle: site.role, images: [portrait] },
    about: { meta: 'About', title: site.name, subtitle: site.role, images: [portrait] },
    projects: { title: 'Projects', subtitle: "Things I've made, most of them for HackUDC.", images: projects.slice(0, 2).map(picture) },
    blog: { title: 'Blog', subtitle: 'Long posts about the things that have kept me busy for months, mostly HackUDC.', images: posts.slice(0, 2).map(picture) },
  };

  for (const p of projects) {
    cards[`projects/${p.id}`] = { meta: String(p.data.year), title: p.data.title, subtitle: p.data.description, images: [picture(p)] };
  }

  for (const post of posts) {
    cards[`blog/${post.id}`] = {
      meta: shortDate(post.data.date),
      ...split(post.data.title, post.data.description),
      authors: authorsOf(post.data.authors),
      images: [picture(post)],
    };
  }

  return Object.entries(cards).map(([path, card]) => ({ params: { path }, props: { card } }));
};

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderOg(props.card as OgCard), {
    headers: { 'Content-Type': 'image/png' },
  });
