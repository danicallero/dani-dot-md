import { bio, links, site } from '../data/site';
import { publishedPosts, publishedProjects } from './content';
import { shortDate } from './dates';
import { lastCommit } from './last-commit';
import { livePlaylists } from './playlists';
import type { Preview } from './previews';

/**
 * The cards of the links that leave the site. Each page is asked for its own title, description and picture
 * while the site is being built, so nothing about them is kept in the repository. One that doesn't answer has
 * no card, and the build goes on.
 */
const TIMEOUT = 8000;
const LINK = /\]\((https?:\/\/[^)\s]+)\)/g;

const get = (url: string | URL) =>
  fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-previews)' }, signal: AbortSignal.timeout(TIMEOUT) });

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s: string) =>
  s
    .replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) =>
      hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : (entities[name.toLowerCase()] ?? all),
    )
    .replace(/\s+/g, ' ')
    .trim();

/** The meta tags of a page by name. The first of each wins. */
const metas = (html: string): Record<string, string> =>
  Object.fromEntries(
    [...html.matchAll(/<meta\s[^>]*>/gi)].reverse().flatMap(([tag]) => {
      const attribute = (name: string) => {
        const found = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
        return found?.[2] ?? found?.[3];
      };
      const key = attribute('property') ?? attribute('name');
      const content = attribute('content');
      return key && content ? [[key.toLowerCase(), decode(content)]] : [];
    }),
  );

/** The address of the picture, if a browser can show it from here. */
const pictureOf = async (source: string, page: string) => {
  const { href, protocol } = new URL(source, page);
  if (protocol !== 'https:') return;
  const { ok, headers, body } = await get(href);
  await body?.cancel();
  const own = /same-(origin|site)/.test(headers.get('cross-origin-resource-policy') ?? '');
  return ok && !own && headers.get('content-type')?.startsWith('image/') ? href : undefined;
};

const previewOf = async (url: string): Promise<Preview | undefined> => {
  const page = await get(url);
  if (!page.ok) return;
  const html = await page.text();
  const meta = metas(html);
  const title = meta['og:title'] ?? decode(html.match(/<title[^>]*>([^<]*)/i)?.[1] ?? '');
  if (!title) return;
  const source = meta['og:image'] ?? meta['twitter:image'];
  return {
    // Site names after a separator, and GitHub's " - Overview", say nothing the address doesn't.
    title: title.replace(/ (?:·|- Overview\b).*$/, ''),
    text: (meta['og:description'] ?? meta.description ?? '').replace(/ · /g, ', '),
    meta: new URL(url).hostname.replace(/^www\./, ''),
    // LinkedIn answers with a grey silhouette for people.
    image: source && !url.includes('linkedin.com/in/') ? await pictureOf(source, page.url).catch(() => undefined) : undefined,
  };
};

/** These don't need asking again: my playlists, my profiles, which are behind a login, and a commit that may not be on GitHub yet. */
const known = async (): Promise<Record<string, Preview>> => ({
  ...Object.fromEntries(
    (await livePlaylists()).map((p) => [p.href, { title: p.name, text: p.songs ? `Playlist, ${p.songs} songs` : 'Playlist', meta: 'music.apple.com', image: p.cover }]),
  ),
  [`mailto:${site.email}`]: { title: site.email, text: 'Write to me.', meta: 'Email', image: '/avatar.jpg' },
  ...Object.fromEntries(
    links
      .filter((l) => ['LinkedIn', 'Instagram', 'X'].includes(l.label))
      .map((l) => [l.href, { title: `${site.usual} on ${l.label}`, text: site.role, meta: new URL(l.href).hostname.replace(/^(www|es)\./, ''), image: '/avatar.jpg' }]),
  ),
  ...(lastCommit && {
    [lastCommit.href]: { title: lastCommit.subject, text: `The last change to this website, on ${shortDate(lastCommit.date)}.`, meta: 'github.com', image: lastCommit.image },
  }),
});

const read = async (): Promise<Record<string, Preview>> => {
  const [posts, projects] = await Promise.all([publishedPosts(), publishedProjects()]);
  const mine = await known();
  const urls = new Set(
    [
      ...[...bio, ...[...posts, ...projects].map((entry) => entry.body ?? '')].flatMap((text) => [...text.matchAll(LINK)].map((m) => m[1])),
      ...projects.flatMap(({ data }) => [data.url, data.github]),
      ...links.map((l) => l.href),
    ].filter((url): url is string => !!url?.startsWith('http') && !(url in mine)),
  );
  const found = await Promise.all([...urls].map(async (url) => [url, await previewOf(url).catch(() => undefined)] as const));
  const missing = found.filter(([, preview]) => !preview).map(([url]) => url);
  if (missing.length) console.warn(`[link previews] No card for ${missing.join(', ')}`);
  return { ...Object.fromEntries(found.filter((entry): entry is [string, Preview] => !!entry[1])), ...mine };
};

let previews: ReturnType<typeof read> | undefined;
/** Asked for once per build, or once each time the dev server starts. */
export const linkPreviews = () => (previews ??= read());
