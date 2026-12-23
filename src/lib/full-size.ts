import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** The version of a picture the viewer opens: `name-full.webp` when there is one beside `name.webp`. */
export const fullSize = (src: string) => {
  const full = src.replace(/\.webp$/, '-full.webp');
  return full !== src && existsSync(join(process.cwd(), 'public', full)) ? full : src;
};
