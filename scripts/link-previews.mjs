/**
 * Saves the title, the description and the picture of every page the site links to, for the cards that
 * open on hover. Run it by hand after adding links: `node scripts/link-previews.mjs`. The build never
 * goes to the network, and a link that isn't in the file just has no card.
 */
import { readFile, readdir, writeFile, mkdir, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const DATA = 'src/data/link-previews.json';
const PICTURES = 'public/previews/external';
const posts = (await readdir('src/content/blog')).map((f) => `src/content/blog/${f}`);
const text = (await Promise.all(['src/data/projects.ts', 'src/data/site.ts', ...posts].map((f) => readFile(f, 'utf8')))).join('\n');
const urls = [...new Set([...text.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]))].sort();

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) =>
  s.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) =>
    hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : (entities[name.toLowerCase()] ?? all)).replace(/\s+/g, ' ').trim();
const metas = (html) =>
  Object.fromEntries([...html.matchAll(/<meta\s[^>]*>/gi)].reverse().flatMap(([tag]) => {
    const get = (name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
    const key = get('property') ?? get('name');
    const content = get('content');
    return key && content ? [[(key[2] ?? key[3]).toLowerCase(), decode(content[2] ?? content[3])]] : [];
  }));
/** Site names after a separator, and GitHub's " - Overview", say nothing the address doesn't. */
const tidy = (s) => decode(s).replace(/ (?:·|- Overview\b).*$/, '');
const get = (url) => fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-previews)' }, signal: AbortSignal.timeout(15000) });

await rm(PICTURES, { recursive: true, force: true });
await mkdir(PICTURES, { recursive: true });
const previews = {};
for (const url of urls) {
  const page = await get(url).catch((e) => ({ ok: false, status: e.name }));
  if (!page.ok) {
    console.log('no card:', page.status, url);
    continue;
  }
  const html = await page.text();
  const meta = metas(html);
  const title = meta['og:title'] ?? decode(html.match(/<title[^>]*>([^<]*)/i)?.[1] ?? '');
  if (!title) {
    console.log('no card: no title', url);
    continue;
  }
  const preview = { title: tidy(title), text: decode(meta['og:description'] ?? meta.description ?? '').replace(/ · /g, ', '), meta: new URL(url).hostname.replace(/^www\./, '') };
  const source = meta['og:image'] ?? meta['twitter:image'];
  // LinkedIn answers with a grey silhouette for people.
  if (source && !url.includes('linkedin.com/in/')) {
    const name = `${createHash('sha256').update(url).digest('hex').slice(0, 12)}.webp`;
    try {
      const picture = await get(new URL(source, page.url));
      if (!picture.ok) throw new Error(String(picture.status));
      await sharp(Buffer.from(await picture.arrayBuffer())).resize(640, 336, { fit: 'cover' }).webp({ quality: 80 }).toFile(`${PICTURES}/${name}`);
      preview.image = `/previews/external/${name}`;
    } catch (e) {
      console.log('no picture:', e.message, url);
    }
  }
  previews[url] = preview;
}
await writeFile(DATA, `${JSON.stringify(previews, null, 2)}\n`);
console.log(Object.keys(previews).length, 'of', urls.length);
