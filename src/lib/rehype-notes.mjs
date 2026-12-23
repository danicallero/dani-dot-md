/**
 * Turns Markdown footnotes ([^1]) into margin notes: the text of each one moves next to its number,
 * with the same markup project pages use, and the list at the end goes away.
 */
const isElement = (node, name) => node.type === 'element' && (!name || node.tagName === name);
const has = (node, prop) => isElement(node) && node.properties?.[prop] !== undefined;

const walk = (node, visit) => {
  // A copy, because a visit can replace a child with two.
  [...(node.children ?? [])].forEach((child) => {
    visit(child, node);
    walk(child, visit);
  });
};

export default function rehypeNotes() {
  return (tree) => {
    const list = tree.children.find((node) => has(node, 'dataFootnotes'));
    if (!list) return;
    tree.children.splice(tree.children.indexOf(list), 1);

    const notes = new Map();
    walk(list, (node) => {
      if (isElement(node, 'li') && node.properties.id) {
        const content = node.children.filter((child) => isElement(child, 'p')).flatMap((p) => p.children);
        notes.set(node.properties.id, content.filter((child) => !has(child, 'dataFootnoteBackref')));
      }
    });

    let n = 0;
    walk(tree, (node, parent) => {
      const ref = isElement(node, 'sup') && node.children.find((child) => has(child, 'dataFootnoteRef'));
      if (!ref) return;
      n += 1;
      const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
      const text = (value) => ({ type: 'text', value });
      parent.children.splice(
        parent.children.indexOf(node),
        1,
        el('a', { className: ['note-ref'], id: `ref-${n}`, href: `#note-${n}`, ariaLabel: `Note ${n}` }, [text(String(n))]),
        el('small', { className: ['note'], id: `note-${n}` }, [
          el('span', { className: ['note-number'] }, [text(`${n}.`)]),
          text(' '),
          ...notes.get(ref.properties.href.slice(1)),
          text('\u00a0'),
          el('a', { className: ['note-back'], href: `#ref-${n}`, ariaLabel: 'Back to the text' }, []),
        ]),
      );
    });
  };
}
