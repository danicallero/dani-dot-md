import { playlists } from '../data/site';

export interface Playlist {
  name: string;
  about?: string;
  /** Address of the cover on Apple's servers. */
  cover: string;
  songs?: number;
  href: string;
  lang?: string;
  speed: number;
  energy: number;
}

const TRIES = 3;

/** The name, the description and the cover come from the public page of the playlist, inside the data it's drawn with. */
const read = async (playlist: (typeof playlists)[number]): Promise<Playlist> => {
  const page = await fetch(playlist.href, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; dani.md)' }, signal: AbortSignal.timeout(15000) });
  if (!page.ok) throw new Error(String(page.status));
  const html = await page.text();
  const json = html.match(/<script[^>]*id="serialized-server-data"[^>]*>(.*?)<\/script>/s)?.[1];
  const header = JSON.parse(json ?? '{}').data?.[0]?.data?.sections?.[0]?.items?.[0];
  const cover: string | undefined = header?.artwork?.dictionary?.url;
  if (!header?.title || !cover) throw new Error('the page has changed');
  const songs = html.match(/<meta[^>]*property="og:description"[^>]*content="[^"]*?(\d+)/)?.[1];
  return {
    ...playlist,
    name: header.title,
    about: header.modalPresentationDescriptor?.paragraphText || undefined,
    cover: cover.replace('{w}x{h}', '600x600').replace('{f}', 'webp'),
    songs: songs ? Number(songs) : undefined,
  };
};

const persist = async (playlist: (typeof playlists)[number]) => {
  for (let i = 1; ; i++) {
    try {
      return await read(playlist);
    } catch (e) {
      if (i < TRIES) continue;
      console.warn(`[playlists] Left out ${playlist.href}: ${(e as Error).message}`);
      return undefined;
    }
  }
};

let found: Promise<Playlist[]> | undefined;
/** As they are on Apple Music right now, asked for once per build. One that can't be read is left out. */
export const livePlaylists = () => (found ??= Promise.all(playlists.map(persist)).then((all) => all.filter((p) => p !== undefined)));
