import rss from '@astrojs/rss';
import { publishedPosts } from '../lib/content';
import { site } from '../data/site';

export async function GET(context: { site: URL }) {
  const posts = await publishedPosts();
  return rss({
    title: `${site.domain}, blog`,
    description: 'What Daniel Callero Costales writes about HackUDC, organizing events and the software behind them.',
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/blog/${p.id}/`,
    })),
  });
}
