import { fullSize } from './full-size.mjs';

/**
 * A tiny inline-markdown renderer for text written in data files: [text](url) links, `code`,
 * **bold**, *italics*, ![alt](src) pictures and ^[margin notes]. Everything else is escaped. The input is ours, never visitors', but escaping
 * keeps a stray "<" from breaking the page.
 */
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const NOTE = /\^\[((?:[^[\]]|\[[^\]]*\])*)\]/g;

const render = (text: string) =>
  text
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\s](?:[^*]*[^*\s])?)\*/g, '<em>$1</em>')
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_m, alt: string, src: string) => `<img src="${src}" data-full="${fullSize(src)}" alt="${alt.replace(/"/g, '&quot;')}" loading="lazy">`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, href: string) =>
      /^https?:/.test(href) ? `<a href="${href}" rel="noopener noreferrer" target="_blank">${label}</a>` : `<a href="${href}">${label}</a>`,
    );

/** One per page: notes are numbered in the order their paragraphs go through it. */
export const createInline = () => {
  let n = 0;
  return (text: string) =>
    render(
      escape(text).replace(NOTE, (_m, note: string) => {
        n += 1;
        // A picture at the end of a note goes under the way back, which belongs to the last line of text.
        const [, words, picture] = note.match(/^(.*?)\s*(!\[[^\]]*\]\([^)]*\))?$/s)!;
        return `<a class="note-ref" id="ref-${n}" href="#note-${n}" aria-label="Note ${n}">${n}</a><small class="note" id="note-${n}"><span class="note-number">${n}.</span> ${words}&nbsp;<a class="note-back" href="#ref-${n}" aria-label="Back to the text"></a>${picture ?? ''}</small>`;
      }),
    );
};
