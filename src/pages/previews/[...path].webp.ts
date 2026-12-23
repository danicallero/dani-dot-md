import type { APIRoute, GetStaticPaths } from 'astro';
import { join } from 'node:path';
import sharp from 'sharp';
import { pagePreviews } from '../../lib/previews';

// A small copy of each page's picture, for the card that opens over a link to it.
export const getStaticPaths: GetStaticPaths = async () =>
  Object.entries(await pagePreviews())
    .filter(([, p]) => p.image)
    .map(([path, p]) => ({ params: { path: path.slice(1) }, props: { image: p.image } }));

export const GET: APIRoute = async ({ props }) => {
  const picture = await sharp(join(process.cwd(), 'public', props.image))
    .resize(640, 336, { fit: 'cover', position: 'attention' })
    .flatten({ background: '#ffffff' })
    .webp({ quality: 80 })
    .toBuffer();
  return new Response(new Uint8Array(picture), { headers: { 'Content-Type': 'image/webp' } });
};
