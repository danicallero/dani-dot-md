import { mediaPath } from './media.mjs';

/** Collection and slug of the file being read, from src/content/<collection>/<slug>.mdx. */
export const entryOf = (file) => {
  const [, collection, id] = String(file.path ?? '').replaceAll('\\', '/').match(/\/content\/([^/]+)\/(.+)\.mdx?$/) ?? [];
  return collection && { collection, id };
};

/** The end of a note that opened just before `start`: the child and the position of its closing bracket. */
const closing = (children, first, start) => {
  let depth = 1;
  for (let i = first; i < children.length; i++) {
    if (children[i].type !== 'text') continue;
    const { value } = children[i];
    for (let at = i === first ? start : 0; at < value.length; at++) {
      if (value[at] === '[') depth++;
      if (value[at] === ']' && --depth === 0) return { i, at };
    }
  }
};

/**
 * Shorthands for posts and projects:
 * - `![alt](photo.webp)` finds the picture in the media folder of the entry.
 * - `^[a note]` is a footnote written in place, and rehype-notes puts it in the margin.
 */
export default function remarkWriting() {
  return (tree, file) => {
    const entry = entryOf(file);
    const definitions = [];

    const visit = (node) => {
      if (node.type === 'image' && entry) node.url = mediaPath(node.url, entry.collection, entry.id);
      if (!node.children) return;
      for (let i = 0; i < node.children.length; i++) {
        const { type, value } = node.children[i];
        const open = type === 'text' ? value.indexOf('^[') : -1;
        if (open < 0) continue;
        const end = closing(node.children, i, open + 2);
        if (!end) continue;
        const text = (v) => (v ? [{ type: 'text', value: v }] : []);
        const last = node.children[end.i].value;
        const note =
          end.i === i
            ? text(value.slice(open + 2, end.at))
            : [...text(value.slice(open + 2)), ...node.children.slice(i + 1, end.i), ...text(last.slice(0, end.at))];
        const id = `inline-${definitions.length + 1}`;
        definitions.push({ type: 'footnoteDefinition', identifier: id, label: id, children: [{ type: 'paragraph', children: note }] });
        const before = text(value.slice(0, open));
        node.children.splice(i, end.i - i + 1, ...before, { type: 'footnoteReference', identifier: id, label: id }, ...text(last.slice(end.at + 1)));
        i += before.length;
      }
      node.children.forEach(visit);
    };

    visit(tree);
    definitions.forEach(visit);
    tree.children.push(...definitions);
  };
}
