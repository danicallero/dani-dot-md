import type { Preview } from '../lib/previews';

const OPEN_AFTER = 180;
const CLOSE_AFTER = 160;
const GAP = 10;

/** The lists and the links at the end of a page already are what the card would say. */
const WITHOUT_CARD = '.skip, .note-ref, .note-back, [href^="#"], .index a, .pager a';

/** A card with the picture, title and description of a link, while the pointer or the focus is on it. */
export function setupPreviews() {
  const links = document.querySelectorAll<HTMLAnchorElement>(`a[href]:not(${WITHOUT_CARD})`);
  if (!links.length || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const image = Object.assign(document.createElement('img'), { alt: '', width: 640, height: 336, referrerPolicy: 'no-referrer' });
  const [title, text, meta] = ['strong', 'span', 'small'].map((tag) => document.createElement(tag));
  const card = document.createElement('a');
  card.className = 'preview';
  // It repeats what the link already leads to, so it stays out of the way of screen readers and the Tab key.
  card.setAttribute('aria-hidden', 'true');
  card.tabIndex = -1;
  card.append(image, title, text, meta);

  let all: Promise<Record<string, Preview>> | undefined;
  const find = async (link: HTMLAnchorElement): Promise<Preview | undefined> => {
    const { title, text, image } = link.dataset;
    if (title && text) return { title, text, image, meta: 'github.com' };
    all ??= fetch('/previews.json').then((r) => r.json());
    if (link.origin !== location.origin) return (await all)[link.getAttribute('href')!];
    return link.pathname === location.pathname ? undefined : (await all)[link.pathname.replace(/(.)\/$/, '$1')];
  };

  // Pictures of other sites come straight from them, and one day they may not be there.
  image.addEventListener('error', () => {
    image.hidden = true;
    if (current) place(current, pointer);
  });

  let timer = 0;
  let pointer: number | undefined;
  let current: HTMLAnchorElement | undefined;
  const close = () => {
    clearTimeout(timer);
    current = undefined;
    card.classList.remove('open');
  };
  const closeSoon = () => {
    clearTimeout(timer);
    timer = window.setTimeout(close, CLOSE_AFTER);
  };

  const place = (link: HTMLAnchorElement, x?: number) => {
    // A link can be split between two lines: the card goes with the piece under the pointer.
    const boxes = Array.from(link.getClientRects());
    const box = boxes.find((b) => x !== undefined && x >= b.left && x <= b.right) ?? boxes[0];
    const { offsetWidth: w, offsetHeight: h } = card;
    const left = Math.min(Math.max(GAP, box.left + box.width / 2 - w / 2), document.documentElement.clientWidth - w - GAP);
    const header = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
    const above = box.top - h - GAP > header;
    card.style.left = `${left}px`;
    // Next to something as tall as a cover there may be no room on either side, and then it goes over it.
    const top = above ? box.top - h - GAP : Math.min(box.bottom + GAP, innerHeight - h - GAP);
    card.style.top = `${top}px`;
    card.classList.toggle('below', !above);
  };

  const open = (link: HTMLAnchorElement, x?: number) => {
    clearTimeout(timer);
    if (current === link) return;
    timer = window.setTimeout(async () => {
      current = link;
      const preview = await find(link);
      if (current !== link) return;
      if (!preview) return close();
      card.href = link.href;
      card.target = link.target;
      card.rel = link.rel;
      title.textContent = preview.title;
      text.textContent = preview.text;
      meta.textContent = preview.meta;
      if (!card.isConnected) document.body.append(card);
      pointer = x;
      image.hidden = !preview.image;
      // Without this the picture of the last card stays until the new one arrives.
      image.removeAttribute('src');
      if (preview.image) image.src = preview.image;
      place(link, x);
      card.classList.add('open');
    }, OPEN_AFTER);
  };

  links.forEach((link) => {
    // The browser's own label would open on top of the card. The name for screen readers is another one.
    if (link.ariaLabel) link.removeAttribute('title');
    link.addEventListener('pointerenter', (e) => open(link, e.clientX));
    link.addEventListener('pointerleave', closeSoon);
    link.addEventListener('focus', () => link.matches(':focus-visible') && open(link));
    link.addEventListener('blur', closeSoon);
  });
  card.addEventListener('pointerenter', () => clearTimeout(timer));
  card.addEventListener('pointerleave', closeSoon);
  addEventListener('scroll', close, { passive: true });
  addEventListener('keydown', (e) => e.key === 'Escape' && close());
}
