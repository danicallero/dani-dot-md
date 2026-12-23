interface Photo {
  src: string;
  alt: string;
  caption: string;
}

const EVERY = 3500;
/** Never the one next to the last that changed. */
const ORDER = [0, 2, 1, 3];

/** The photos take turns, one place at a time. Pressing one brings the next. */
export function setupAlbum() {
  const root = document.querySelector<HTMLElement>('.album');
  if (!root) return;

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const figures = [...root.querySelectorAll('figure')];
  const queue = JSON.parse(root.dataset.rest ?? '[]') as Photo[];
  for (let i = queue.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [queue[i], queue[j]] = [queue[j], queue[i]];
  }
  const changing = new Set<HTMLElement>();

  const change = async (figure: HTMLElement) => {
    const button = figure.querySelector('button')!;
    const old = figure.querySelector('img')!;
    const caption = figure.querySelector('figcaption')!;
    if (changing.has(figure) || !queue.length) return;
    changing.add(figure);
    const photo = queue.shift()!;
    const next = old.cloneNode() as HTMLImageElement;
    next.src = photo.src;
    next.alt = photo.alt;
    try {
      await next.decode();
    } catch {
      // Without a connection the photo that is there stays, and this one waits for another turn.
      queue.push(photo);
      changing.delete(figure);
      return;
    }
    queue.push({ src: old.src, alt: old.alt, caption: caption.textContent ?? '' });
    button.append(next);
    if (!calm.matches) {
      const fade = { duration: 700, easing: 'ease' };
      caption.animate([{ opacity: 1 }, { opacity: 0, offset: 0.4 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }], fade);
      setTimeout(() => (caption.textContent = photo.caption), 320);
      await next.animate([{ opacity: 0 }, { opacity: 1 }], fade).finished;
    }
    caption.textContent = photo.caption;
    old.remove();
    changing.delete(figure);
  };

  for (const figure of figures) {
    figure.querySelector('button')!.addEventListener('click', () => change(figure));
  }

  let turn = 0;
  let timer = 0;
  let visible = false;
  const busy = () => root.matches(':hover, :focus-within') || document.hidden;
  const update = () => {
    clearInterval(timer);
    if (!visible || calm.matches) return;
    timer = window.setInterval(() => {
      if (!busy()) change(figures[ORDER[turn++ % ORDER.length]]);
    }, EVERY);
  };
  calm.addEventListener('change', update);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }, { threshold: 0.3 }).observe(root);
}
