/**
 * Starts a post or a project, or adds a photo to the album of the about page:
 *
 *   pnpm new post "The title"
 *   pnpm new project "The title"
 *   pnpm new photo ~/Desktop/photo.jpg "The caption" "What you see in it, for people who can't"
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';

const [kind, ...args] = process.argv.slice(2);
const stop = (message) => {
  console.error(message);
  process.exit(1);
};
const slugify = (text) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

const start = async (collection, fields) => {
  const [title] = args;
  const slug = slugify(title ?? '');
  if (!slug) stop(`It needs a title: pnpm new ${kind} "The title"`);
  const file = `src/content/${collection}/${slug}.mdx`;
  if (existsSync(file)) stop(`${file} already exists`);
  const media = `public/${collection}/${slug}/media`;
  await mkdir(media, { recursive: true });
  await writeFile(file, `---\ntitle: ${JSON.stringify(title)}\ndescription: "One line about it"\n${fields}tags: []\ndraft: true\n---\n\nWrite here.\n`);
  console.log(`Text:     ${file}\nPictures: ${media}/\nPreview:  /${collection}/${slug}/ under \`pnpm dev\`\nTo publish it, delete the line "draft: true".`);
};

const photo = async () => {
  const [source, caption, alt] = args;
  if (!source || !caption || !alt) stop('It needs a file, a caption and a description: pnpm new photo photo.jpg "The caption" "What you see in it"');
  if (!existsSync(source)) stop(`There's no file at ${source}`);
  const name = slugify(basename(source, extname(source)));
  const target = `public/album/${name}.webp`;
  if (!name || existsSync(target)) stop(`Rename the file first: there's no room for ${target}`);
  const data = 'src/data/site.ts';
  const text = await readFile(data, 'utf8');
  const [before, list] = text.split(/(?<=\nexport const album = \[\n)/);
  const end = list?.indexOf('\n];') ?? -1;
  if (end < 0) stop(`Can't find the album in ${data}`);
  const { default: sharp } = await import('sharp');
  await sharp(source).rotate().resize(760, 760, { fit: 'cover', position: 'attention' }).webp({ quality: 82 }).toFile(target);
  const line = `\n  { name: ${JSON.stringify(name)}, caption: ${JSON.stringify(caption)}, alt: ${JSON.stringify(alt)} },`;
  await writeFile(data, before + list.slice(0, end) + line + list.slice(end));
  console.log(`Added ${target}. Look at how it was cropped, and at its line in ${data}: the first four are the ones on the page.`);
};

const kinds = {
  post: () => start('blog', `date: ${today}\n`),
  project: () => start('projects', `year: ${now.getFullYear()}\n`),
  photo,
};
if (!Object.hasOwn(kinds, kind ?? '')) stop('pnpm new post "Title", pnpm new project "Title" or pnpm new photo file "Caption" "Description"');
await kinds[kind]();
