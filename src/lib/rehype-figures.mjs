import sharp from 'sharp';
import { fullSize } from './full-size.mjs';
import { mustExist, publicFile } from './media.mjs';

const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const blank = (node) => (node.type === 'text' && !node.value.trim()) || node.tagName === 'br';

/** The pictures of a paragraph with nothing else in it, each with the line in italics under it, if there is one. */
const figuresIn = (paragraph) => {
  const figures = [];
  for (const node of paragraph.children) {
    if (blank(node)) continue;
    if (node.tagName === 'img') figures.push({ img: node });
    else if (node.tagName === 'em' && figures.length && !figures.at(-1).caption) figures.at(-1).caption = node.children;
    else return [];
  }
  return figures;
};

/**
 * A picture on its own is a figure, and several together are a row:
 *
 *   ![alt](photo.webp)
 *   *The caption, with [links](/about)*
 *
 * `photo.webp#center` and `photo.webp#plain` add that class. Links that leave the site open in another tab.
 */
export default function rehypeFigures() {
  return async (tree, file) => {
    const images = [];
    const visit = (node) => {
      (node.children ?? []).forEach((child, i) => {
        if (child.tagName === 'img') images.push(child);
        if (child.tagName === 'a' && /^https?:/.test(child.properties.href ?? '')) Object.assign(child.properties, { rel: 'noopener noreferrer', target: '_blank' });
        visit(child);
        const figures = child.tagName === 'p' ? figuresIn(child) : [];
        if (!figures.length) return;
        const made = figures.map(({ img, caption }) => {
          const [src, variant] = img.properties.src.split('#');
          img.properties.src = src;
          img.single = figures.length === 1;
          return el('figure', variant ? { className: [variant] } : {}, [img, ...(caption ? [el('figcaption', {}, caption)] : [])]);
        });
        node.children[i] = made.length === 1 ? made[0] : el('div', { className: ['figure-row'] }, made);
      });
    };
    visit(tree);

    await Promise.all(
      images.map(async (img) => {
        const { src } = img.properties;
        Object.assign(img.properties, { dataFull: fullSize(src), loading: 'lazy' });
        if (!src.startsWith('/')) return;
        mustExist(src, file.path);
        // The browser reserves the space of a single picture before it loads.
        if (img.single) {
          const { width, height } = await sharp(publicFile(src)).metadata();
          Object.assign(img.properties, { width, height });
        }
        delete img.single;
      }),
    );
  };
}
