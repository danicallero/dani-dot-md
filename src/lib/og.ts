import satori from 'satori';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { namesOf, type Author } from './authors';

/**
 * Social share images (1200x630), drawn at build time: the title in Libron on paper white, and the
 * page's own picture, in colour, filling the other side up to the edges.
 */

export interface OgCard {
  title: string;
  subtitle?: string;
  /** Small line above the title: a year, a date. */
  meta?: string;
  /** Who wrote it, with their pictures, at the foot of the card. */
  authors?: Author[];
  /** Paths under /public. One fills the whole side, several are stacked. */
  images: string[];
}

const W = 1200;
const H = 630;
const PAD = 60;
const PICTURE_W = 640;
const GAP = 6;
const TEXT_W = W - PICTURE_W - PAD * 2;
const INK = '#111111';
const GREY = '#6b6b6b';

type Style = Record<string, string | number>;
type El = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Style, children?: unknown, props: Record<string, unknown> = {}): El => ({
  type,
  props: { style, children, ...props },
});

let fonts: { name: string; data: Buffer; weight: 400 | 700; style: 'normal' }[] | undefined;
async function loadFonts() {
  fonts ??= await Promise.all(
    ([400, 700] as const).map(async (weight) => ({
      name: 'Libron',
      data: await readFile(join(process.cwd(), `src/assets/fonts/libron-${weight}-normal.ttf`)),
      weight,
      style: 'normal' as const,
    })),
  );
  return fonts;
}

/** Crops the picture to its box, as a JPEG data URI (satori can't read WebP). */
async function picture(src: string, width: number, height: number) {
  const buf = await sharp(join(process.cwd(), 'public', src))
    .resize(width * 2, height * 2, { fit: 'cover', position: 'attention' })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 90 })
    .toBuffer();
  return el('img', { width, height }, undefined, { src: `data:image/jpeg;base64,${buf.toString('base64')}`, width, height });
}

/** The longest word has to fit in one line, and the whole title in about four. */
function titleSize(text: string) {
  const longest = Math.max(...text.split(/\s+/).map((word) => word.length));
  const byLength = text.length <= 12 ? 92 : text.length <= 26 ? 68 : text.length <= 44 ? 54 : text.length <= 70 ? 46 : 38;
  return Math.min(byLength, Math.floor(TEXT_W / (longest * 0.56)));
}

export async function renderOg({ title, subtitle, meta, authors, images }: OgCard): Promise<Buffer> {
  const height = (H - GAP * (images.length - 1)) / images.length;
  const pictures = await Promise.all(images.map((src) => picture(src, PICTURE_W, Math.ceil(height))));

  const faces = await Promise.all(
    (authors ?? []).flatMap((a) => (a.image ? [a.image] : [])).map(async (image, i) => {
      const face = await picture(image, 48, 48);
      face.props.style = { borderRadius: 24, marginLeft: i ? -14 : 0 };
      return face;
    }),
  );

  const text = el('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: TEXT_W, height: H - PAD * 2 }, [
    el('div', { display: 'flex', fontSize: 28 }, [
      el('span', { fontWeight: 700 }, 'dani'),
      el('span', { color: GREY }, '.md'),
    ]),
    el('div', { display: 'flex', flexDirection: 'column' }, [
      meta && el('div', { display: 'flex', fontSize: 24, color: GREY, marginBottom: 14 }, meta),
      el('div', { display: 'flex', fontSize: titleSize(title), fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.015em' }, title),
      subtitle && el('div', { display: 'block', marginTop: 20, fontSize: 25, lineHeight: 1.4, color: GREY, lineClamp: title.length > 44 ? 3 : 4 }, subtitle),
    ].filter(Boolean)),
    authors &&
      el('div', { display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, lineHeight: 1.25, fontWeight: 700 }, [
        el('div', { display: 'flex' }, faces),
        el('div', { display: 'block', flex: 1 }, namesOf(authors)),
      ]),
  ].filter(Boolean));

  const tree = el('div', { display: 'flex', position: 'relative', width: W, height: H, background: '#ffffff', color: INK, fontFamily: 'Libron' }, [
    el('div', { display: 'flex', position: 'absolute', left: PAD, top: PAD }, [text]),
    el('div', { display: 'flex', flexDirection: 'column', gap: GAP, position: 'absolute', left: W - PICTURE_W, top: 0, width: PICTURE_W, height: H }, pictures),
  ]);

  const svg = await satori(tree as never, { width: W, height: H, fonts: await loadFonts() });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
