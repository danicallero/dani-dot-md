const WORDS_PER_MINUTE = 220;

/** A chart counts as a picture. */
const PICTURE = /<img\b|<(?:Waits|Weeks)\b|!\[[^\]]*\]\([^)]*\)/g;

/** Seconds spent on the pictures: 12 on the first, one less on each of the next, never under 3. */
const pictureSeconds = (count: number) => Array.from({ length: count }, (_, i) => Math.max(3, 12 - i)).reduce((a, b) => a + b, 0);

/** Minutes to read a text and look at its pictures, ignoring markup. The gallery and the videos are optional, so they don't count. */
export const readingTime = (text = '') => {
  const words =
    text
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\]\([^)]*\)/g, ' ')
      .match(/[\p{L}\p{N}'’]+/gu)?.length ?? 0;
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE + pictureSeconds(text.match(PICTURE)?.length ?? 0) / 60))} min read`;
};
