/** Long pages: the bar that fills in the header, the title that joins it, the contents list and Share. */
export function setupReading() {
  const header = document.querySelector<HTMLElement>('.site-header');
  const bar = document.querySelector<HTMLElement>('.header-bar');
  const summary = document.querySelector<HTMLElement>('.header-reading');
  const title = document.querySelector<HTMLElement>('.reading h1');
  const article = document.querySelector<HTMLElement>('.reading .article');
  if (!header || !bar || !summary || !title || !article) return;

  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc a'));
  const sections = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));

  // Scrolling down shows the title and Share, scrolling up the rest of the header.
  let last = scrollY;
  let down = false;

  const update = () => {
    if (Math.abs(scrollY - last) > 4) {
      down = scrollY > last;
      last = scrollY;
    }
    const { bottom } = article.getBoundingClientRect();
    const distance = bottom + scrollY - innerHeight;
    const read = distance > 0 ? Math.min(1, scrollY / distance) : 1;
    header.style.setProperty('--read', String(read));
    // Whoever is moving through the header with the keyboard keeps it.
    const summed = down && title.getBoundingClientRect().bottom < header.offsetHeight && !bar.querySelector(':focus-visible');
    header.classList.toggle('with-title', summed);
    bar.inert = summed;
    summary.inert = !summed;

    const reached = sections.filter((s) => s && s.getBoundingClientRect().top < innerHeight * 0.35).length;
    const current = read === 1 ? links.length - 1 : reached - 1;
    links.forEach((a, i) => (i === current ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
  };

  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };
  addEventListener('scroll', queue, { passive: true });
  new ResizeObserver(queue).observe(document.body);
  update();

  setupShare(title.textContent ?? document.title);
}

function setupShare(title: string) {
  const url = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? location.href;
  document.querySelectorAll<HTMLButtonElement>('.share').forEach((button) => {
    const label = button.querySelector<HTMLElement>('[data-share-label]')!;
    const text = label.textContent;
    const tell = (message: string) => {
      label.textContent = message;
      button.classList.add('told');
      setTimeout(() => {
        label.textContent = text;
        button.classList.remove('told');
      }, 2000);
    };
    button.hidden = false;
    button.addEventListener('click', async () => {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) {
        // Closing the share sheet rejects too, and there is nothing to tell the reader then.
        navigator.share({ title, url }).catch((e: DOMException) => {
          if (e.name !== 'AbortError') throw e;
        });
        return;
      }
      try {
        await navigator.clipboard.writeText(url);
        tell('Link copied');
      } catch {
        tell("Couldn't copy the link");
      }
    });
  });
}
