import { existsSync } from 'node:fs';
import { publicFile } from './media.mjs';

/** The version of a picture the viewer opens: `name-full.webp` when there is one beside `name.webp`. */
export const fullSize = (/** @type {string} */ src) => {
  const full = src.replace(/\.webp$/, '-full.webp');
  return full !== src && existsSync(publicFile(full)) ? full : src;
};
