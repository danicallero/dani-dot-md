import type { dialogue } from '../data/site';

/** Press the photo and the next one comes with something to say, a letter at a time. */
export function setupPortrait() {
  const root = document.querySelector<HTMLElement>('.portrait');
  const button = root?.querySelector('button');
  const img = root?.querySelector('img');
  const says = root?.querySelector<HTMLElement>('.says');
  const line = says?.querySelector<HTMLElement>('.line');
  if (!root || !button || !img || !says || !line) return;

  const { lines, again } = JSON.parse(root.dataset.dialogue!) as typeof dialogue;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  // A failed GitHub photo has already been swapped for the copy by the time anyone presses.
  let first = '';
  /** 0 is the first photo, and the rest go one ahead of their place in `lines`. */
  let current = 0;
  let rounds = 0;
  let typing = 0;

  // Whoever listens to the page gets each line once and whole.
  const live = document.createElement('span');
  live.className = 'sr-only';
  live.setAttribute('role', 'status');
  root.append(live);

  const say = (text: string) => {
    clearInterval(typing);
    live.textContent = text;
    says.ariaHidden = 'true';
    // The letters to come take their room from the start, so the balloon doesn't grow while it talks.
    const rest = document.createElement('span');
    rest.className = 'unsaid';
    const said = document.createTextNode('');
    line.replaceChildren(said, rest);
    let n = calm.matches ? text.length : 0;
    const tick = () => {
      said.data = text.slice(0, n);
      rest.textContent = text.slice(n);
      if (n++ >= text.length) clearInterval(typing);
    };
    typing = window.setInterval(tick, 26);
    tick();
  };

  const load = (i: number) => {
    const next = new Image();
    next.src = i ? lines[i - 1].photo : first;
    return next;
  };

  const after = (i: number) => (i + 1) % (lines.length + 1);

  button.addEventListener('pointerenter', () => load(after(current)), { once: true });
  button.addEventListener('click', async () => {
    first ||= img.src;
    const i = (current = after(current));
    root.classList.add('talking');
    const next = load(i);
    await next.decode();
    if (i !== current) return;
    img.src = next.src;
    if (!calm.matches) {
      const turn = i % 2 ? 1.6 : -1.6;
      img.animate([{ transform: `scale(0.965) rotate(${turn}deg)` }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(0.2, 1.4, 0.4, 1)' });
      says.animate([{ transform: 'scale(0.9)' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(0.2, 1.6, 0.4, 1)' });
    }
    say(i ? lines[i - 1].says : again[Math.min(rounds++, again.length - 1)]);
    load(after(i));
  });
}
