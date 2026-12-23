/**
 * Margin notes. Pressing a number marks its note without moving the page; on small screens, where
 * notes are folded away, it also opens it. Without this script the links still work through :target.
 */
export function setupNotes(root: ParentNode = document) {
  const refs = Array.from(root.querySelectorAll<HTMLAnchorElement>('.note-ref'));
  const noteOf = (ref: HTMLAnchorElement) => document.getElementById(ref.hash.slice(1));

  const mark = (chosen: HTMLAnchorElement | null) =>
    refs.forEach((ref) => {
      const on = ref === chosen;
      ref.classList.toggle('marked', on);
      ref.setAttribute('aria-expanded', String(on));
      noteOf(ref)?.classList.toggle('marked', on);
    });

  refs.forEach((ref) => {
    const note = noteOf(ref);
    ref.setAttribute('role', 'button');
    ref.setAttribute('aria-expanded', 'false');

    ref.addEventListener('click', (e) => {
      e.preventDefault();
      const open = !ref.classList.contains('marked');
      mark(open ? ref : null);
      if (open) note?.scrollIntoView({ block: 'nearest' });
    });
    ref.addEventListener('keydown', (e) => {
      if (e.key !== ' ') return;
      e.preventDefault();
      ref.click();
    });

    note?.querySelector('.note-back')?.addEventListener('click', (e) => {
      e.preventDefault();
      mark(ref);
      ref.focus({ preventScroll: true });
      ref.scrollIntoView({ block: 'nearest' });
    });
  });
}
