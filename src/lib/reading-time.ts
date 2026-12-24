import type { Block, Project } from '../data/projects';

const WORDS_PER_MINUTE = 220;

const PICTURE = /<img\b|!\[[^\]]*\]\([^)]*\)/g;

/** Seconds spent on the pictures: 12 on the first, one less on each of the next, never under 3. */
const pictureSeconds = (count: number) => Array.from({ length: count }, (_, i) => Math.max(3, 12 - i)).reduce((a, b) => a + b, 0);

/** Minutes to read a text and look at its pictures, ignoring markup. `pictures` adds the ones that aren't in the text. */
export const readingTime = (text: string, pictures = 0) => {
  const inText = text.match(PICTURE)?.length ?? 0;
  const words =
    text
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\]\([^)]*\)/g, ' ')
      .match(/[\p{L}\p{N}'’]+/gu)?.length ?? 0;
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE + pictureSeconds(inText + pictures) / 60))} min read`;
};

const blockText = (b: Block): string[] => {
  if (b.type === 'p') return [b.text];
  if (b.type === 'list') return b.items;
  if (b.type === 'figure') return [b.caption];
  if (b.type === 'row') return b.figures.map((f) => f.caption);
  return [];
};

const blockPictures = (b: Block) => (b.type === 'row' ? b.figures.length : b.type === 'figure' || b.type === 'weeks' ? 1 : 0);

/** Everything on the project page except the gallery and the videos, which are optional. */
export const projectReadingTime = (p: Project) => {
  const sections = p.sections ?? [];
  const blocks = sections.flatMap((s) => s.blocks);
  // The page only shows the highlights when there are no sections.
  const text = [p.description, p.longDescription, ...(sections.length ? sections.map((s) => s.label) : p.highlights), ...blocks.flatMap(blockText)];
  return readingTime(
    text.join(' '),
    blocks.reduce((n, b) => n + blockPictures(b), 0),
  );
};
