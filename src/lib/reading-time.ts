import type { Project } from '../data/projects';

/** Minutes to read a text, ignoring markup, at 220 words a minute. */
export const readingTime = (text: string) => {
  const words = text.replace(/<[^>]+>/g, ' ').replace(/\]\([^)]*\)/g, ' ').match(/[\p{L}\p{N}'’]+/gu)?.length ?? 0;
  return `${Math.max(1, Math.round(words / 220))} min read`;
};

export const projectReadingTime = (p: Project) =>
  readingTime(
    [p.longDescription, ...(p.sections ?? []).flatMap((s) => s.blocks.flatMap((b) => (b.type === 'p' ? b.text : b.type === 'list' ? b.items : [])))].join(' '),
  );
