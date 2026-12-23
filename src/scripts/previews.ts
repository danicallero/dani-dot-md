import type { Preview } from '../lib/previews';

const OPEN_AFTER = 180;
const CLOSE_AFTER = 160;
const GAP = 10;

/** A card with the picture, title and description of a link in the text, while the pointer or the focus is on it. */
export function setupPreviews() {
  const links = document.querySelectorAll<HTMLAnchorElement>('.prose a[href]:not(.note-ref, .note-back)');
  if (!links.length || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const image = Object.assign(document.createElement('img'), { alt: '', width: 640, height: 336 });
  const [title, text, meta] = ['strong', 'span', 'small'].map((tag) => document.createElement(tag));
  const card = document.createElement('a');
  card.className = 'preview';
  // It repeats what the link already leads to, so it stays out of the way of screen readers and the Tab key.
  card.setAttribute('aria-hidden', 'true');
  card.tabIndex = -1;
  card.append(image, title, text, meta);

  let all: Promise<Record<string, Preview>> | undefined;
  const find = async (link: HTMLAnchorElement) => {
    all ??= fetch('/previews.json').then((r) => r.json());
    const href = link.getAttribute('href')!;
    return (await all)[link.origin === location.origin ? link.pathname.replace(/\/$/, '') : href];
  };

  let timer = 0;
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
    card.style.top = `${above ? box.top - h - GAP : box.bottom + GAP}px`;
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
      image.hidden = !preview.image;
      if (preview.image) image.src = preview.image;
      place(link, x);
      card.classList.add('open');
    }, OPEN_AFTER);
  };

  links.forEach((link) => {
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
