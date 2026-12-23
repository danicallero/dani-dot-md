export interface LightboxItem {
  type: string;
  src: string;
  caption?: string;
  poster?: string;
  width?: number;
  height?: number;
}

/** The page element a viewer item came from, so the image can travel to and from it. */
type SourceOf = (index: number) => HTMLElement | null | undefined;

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const onScreen = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
};

/** Gives an element the shared transition name and returns a function that puts back what was there. */
const tag = (el: HTMLElement) => {
  const name = el.style.viewTransitionName;
  const cls = el.style.getPropertyValue('view-transition-class');
  el.style.viewTransitionName = 'lb-media';
  el.style.setProperty('view-transition-class', 'entry');
  return () => {
    el.style.viewTransitionName = name;
    if (cls) el.style.setProperty('view-transition-class', cls);
    else el.style.removeProperty('view-transition-class');
  };
};

/**
 * Elements named for page-to-page transitions (the strip's first image, list thumbnails,
 * the portrait) would be lifted out of the page and painted above the viewer for the whole
 * animation. Switch their names off while it runs; the returned function puts them back.
 */
const quiet = () => {
  const named = Array.from(document.querySelectorAll<HTMLElement>('[style*="view-transition-name"]')).map((el) => ({
    el,
    name: el.style.viewTransitionName,
  }));
  named.forEach(({ el }) => (el.style.viewTransitionName = 'none'));
  return () => named.forEach(({ el, name }) => (el.style.viewTransitionName = name));
};

/** How far down, or how fast, a finger has to drag the picture to close the viewer. */
const DISMISS_DISTANCE = 110;
const DISMISS_SPEED = 0.6;

interface Slide {
  el: HTMLElement;
  frame: HTMLElement;
  media?: HTMLImageElement | HTMLVideoElement;
  size?: { w: number; h: number };
}

/**
 * Wires a <LightboxDialog> to a list of items and returns a handle to open it
 * at a given position. Shared by the per-gallery viewer and the article-wide one.
 *
 * The pictures sit side by side in a scroll-snapping track, so swiping is the
 * browser's own scrolling and the video keeps all of its native controls: nothing
 * is ever laid over a picture.
 *
 * Opening and closing use a same-document view transition: the image you
 * clicked grows into the viewer and shrinks back to its place. Where that isn't
 * possible (no support, reduced motion, source scrolled out of view) it just
 * opens and closes.
 */
export function setupLightbox(dialog: HTMLDialogElement, items: LightboxItem[], sourceOf?: SourceOf) {
  const track = dialog.querySelector<HTMLElement>('[data-track]')!;
  const counter = dialog.querySelector<HTMLElement>('[data-counter]')!;
  const single = items.length < 2;
  let index = 0;
  let settled = -1;

  const slides: Slide[] = items.map((item) => {
    const el = document.createElement('figure');
    el.className = 'lightbox-slide';
    const frame = document.createElement('div');
    frame.className = 'lightbox-frame';
    el.append(frame);
    if (item.caption) {
      const caption = document.createElement('figcaption');
      caption.className = 'lightbox-caption';
      caption.textContent = item.caption;
      el.append(caption);
    }
    return { el, frame };
  });
  track.append(...slides.map((s) => s.el));

  // Size the picture to its frame: as large as fits, never stretched. Its box is then
  // exactly the picture, which is what lets the transition morph cleanly.
  const fit = ({ frame, media, size }: Slide) => {
    if (!media) return;
    if (!size) {
      media.style.width = '100%';
      media.style.height = '100%';
      return;
    }
    const scale = Math.min(frame.clientWidth / size.w, frame.clientHeight / size.h);
    media.style.width = `${Math.round(size.w * scale)}px`;
    media.style.height = `${Math.round(size.h * scale)}px`;
  };

  const load = (i: number) => {
    const slide = slides[i];
    if (!slide || slide.media) return;
    const item = items[i];
    const media = document.createElement(item.type === 'video' ? 'video' : 'img') as HTMLImageElement | HTMLVideoElement;
    slide.media = media;

    // Dimensions: from the data, else from the element on the page, else once the file loads.
    const source = sourceOf?.(i);
    const w = item.width || (source instanceof HTMLImageElement ? source.naturalWidth : source instanceof HTMLVideoElement ? source.videoWidth : 0);
    const h = item.height || (source instanceof HTMLImageElement ? source.naturalHeight : source instanceof HTMLVideoElement ? source.videoHeight : 0);
    if (w && h) slide.size = { w, h };

    const measured = (mw: number, mh: number) => {
      if (mw && mh) slide.size = { w: mw, h: mh };
      fit(slide);
    };
    if (media instanceof HTMLVideoElement) {
      media.preload = 'none';
      if (item.poster) media.poster = item.poster;
      media.controls = true;
      media.muted = true;
      media.loop = false;
      media.playsInline = true;
      media.addEventListener('loadedmetadata', () => measured(media.videoWidth, media.videoHeight));
    } else {
      media.alt = item.caption ?? '';
      media.draggable = false;
      media.addEventListener('load', () => measured(media.naturalWidth, media.naturalHeight));
    }
    media.src = item.src;
    slide.frame.append(media);
    fit(slide);
  };

  const label = () => {
    const digits = (n: number) => String(n).padStart(2, '0');
    counter.textContent = `${digits(index + 1)} / ${digits(items.length)}`;
  };

  const pause = () =>
    slides.forEach(({ media }) => {
      if (media instanceof HTMLVideoElement) media.pause();
    });

  /** The track has stopped on a picture: get its neighbours ready and play it if it's a video. */
  const settle = () => {
    if (!dialog.open || settled === index) return;
    settled = index;
    pause();
    [index, index + 1, index - 1].forEach(load);
    const { media } = slides[index];
    // Autoplay can be refused (Low Power Mode on iOS); the controls are there for that.
    if (media instanceof HTMLVideoElement) media.play().catch(() => undefined);
  };

  const jump = (i: number, smooth = false) =>
    track.scrollTo({ left: i * track.clientWidth, behavior: smooth && !reducedMotion() ? 'smooth' : 'instant' });

  const go = (step: number) => {
    const target = (index + step + items.length) % items.length;
    load(target);
    // From the last picture back to the first there is no neighbour to slide to.
    jump(target, Math.abs(target - index) === 1);
  };

  let resting: ReturnType<typeof setTimeout> | undefined;
  track.addEventListener('scroll', () => {
    if (!dialog.open || !track.clientWidth) return;
    const current = Math.min(items.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
    if (current !== index) {
      index = current;
      label();
      [index, index + 1, index - 1].forEach(load);
    }
    clearTimeout(resting);
    resting = setTimeout(settle, 120);
  });

  // Turning the phone or resizing the window keeps the same picture in view.
  new ResizeObserver(() => {
    if (!dialog.open || !track.clientWidth) return;
    slides.forEach(fit);
    jump(index);
  }).observe(track);

  // Once the page is pinched in, a finger moves around the picture instead of changing it.
  const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.01;
  window.visualViewport?.addEventListener('resize', () => dialog.toggleAttribute('data-zoomed', zoomed()));

  dialog.querySelectorAll<HTMLElement>('[data-prev], [data-next]').forEach((b) => (b.hidden = single));

  const reveal = (i: number) => {
    // showModal() focuses the first button, which draws a focus ring on open.
    // Park focus on the dialog instead; Tab still reaches the buttons with a visible ring.
    dialog.showModal();
    index = i;
    settled = -1;
    label();
    load(i);
    slides.forEach(fit);
    jump(i);
    settle();
    dialog.focus({ preventScroll: true });
  };

  const run = (update: () => void, cleanup: () => void) => {
    const root = document.documentElement;
    root.dataset.vt = 'viewer';
    const t = document.startViewTransition(update);
    t.finished.finally(() => {
      delete root.dataset.vt;
      cleanup();
    });
  };

  const open = (i: number) => {
    const source = sourceOf?.(i);
    if (!document.startViewTransition || reducedMotion() || !source || !onScreen(source)) {
      reveal(i);
      return;
    }
    let tagged: (() => void) | undefined;
    const unquiet = quiet();
    const restoreSource = tag(source);
    run(
      () => {
        restoreSource();
        reveal(i);
        const m = slides[i].media;
        if (m) tagged = tag(m);
      },
      () => {
        tagged?.();
        unquiet();
      },
    );
  };

  const close = () => {
    if (!dialog.open) return;
    const source = sourceOf?.(index);
    const m = slides[index].media;
    if (!document.startViewTransition || reducedMotion() || !source || !m || !onScreen(source)) {
      dialog.close();
      return;
    }
    const unquiet = quiet();
    const restoreMedia = tag(m);
    let restoreSource: (() => void) | undefined;
    run(
      () => {
        restoreMedia();
        dialog.close();
        restoreSource = tag(source);
      },
      () => {
        restoreSource?.();
        unquiet();
      },
    );
  };

  dialog.querySelector('[data-prev]')!.addEventListener('click', () => go(-1));
  dialog.querySelector('[data-next]')!.addEventListener('click', () => go(1));
  dialog.querySelector('[data-close]')!.addEventListener('click', close);
  dialog.addEventListener('close', () => {
    clearTimeout(resting);
    pause();
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });
  // Escape goes through the same path, so it animates too.
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  dialog.addEventListener('keydown', (e) => {
    // Inside a video the arrows belong to its own controls.
    if (single || e.target instanceof HTMLVideoElement) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    go(e.key === 'ArrowLeft' ? -1 : 1);
  });

  // Drag the picture down to close, on touch screens. Sideways drags never get here:
  // the track's touch-action hands them to the browser as scrolling.
  let drag: { id: number; x: number; y: number; at: number; media: HTMLElement; moved: boolean } | null = null;
  const release = () => {
    if (!drag) return;
    const { media } = drag;
    drag = null;
    media.style.transition = reducedMotion() ? '' : 'transform 0.2s ease-out';
    media.style.transform = '';
    media.addEventListener('transitionend', () => (media.style.transition = ''), { once: true });
  };
  track.addEventListener('pointerdown', (e) => {
    const { media } = slides[index];
    if (e.pointerType !== 'touch' || !e.isPrimary || zoomed() || !media || e.target instanceof HTMLVideoElement) {
      release();
      return;
    }
    media.style.transition = '';
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp, media, moved: false };
  });
  track.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = e.clientY - drag.y;
    if (!drag.moved && (dy < 8 || Math.abs(e.clientX - drag.x) > dy)) return;
    drag.moved = true;
    drag.media.style.transform = `translateY(${Math.max(0, dy)}px)`;
  });
  track.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = e.clientY - drag.y;
    const speed = dy / Math.max(1, e.timeStamp - drag.at);
    if (!drag.moved || (dy < DISMISS_DISTANCE && speed < DISMISS_SPEED)) {
      release();
      return;
    }
    const { media } = drag;
    drag = null;
    dialog.addEventListener('close', () => (media.style.transform = ''), { once: true });
    close();
  });
  track.addEventListener('pointercancel', release);

  return { open };
}
