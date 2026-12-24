import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** `photo.webp` in the text of projects/hackos is `/projects/hackos/media/photo.webp`. Paths and addresses stay as they are. */
export const mediaPath = (src, collection, id) => (/^(\/|[a-z]+:)/i.test(src) ? src : `/${collection}/${id}/media/${src}`);

export const publicFile = (src) => join(process.cwd(), 'public', src);

/** Stops the build with the name of the file that is missing. */
export const mustExist = (src, where) => {
  if (src.startsWith('/') && !existsSync(publicFile(src))) throw new Error(`${where}: there's no file at public${src}`);
  return src;
};
