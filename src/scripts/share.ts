/** The share buttons open a sheet with what the link looks like and the places to send it. */
export function setupShare(title: string) {
  const sheet = document.querySelector<HTMLDialogElement>('.share-sheet');
  if (!sheet) return;
  const url = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? location.href;
  const picture = document.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.content;
  const [u, t] = [url, title].map(encodeURIComponent);
  const to = {
    mail: `mailto:?subject=${t}&body=${u}`,
    x: `https://x.com/intent/post?text=${t}&url=${u}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
  };
  for (const [name, href] of Object.entries(to)) sheet.querySelector<HTMLAnchorElement>(`[data-to="${name}"]`)!.href = href;

  const label = sheet.querySelector<HTMLElement>('.share-copy span')!;
  sheet.querySelector('.share-copy')!.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      label.textContent = 'Link copied';
    } catch {
      label.textContent = "Couldn't copy the link";
    }
  });

  if (navigator.share) {
    const more = sheet.querySelector<HTMLElement>('.share-more')!;
    more.hidden = false;
    // Closing the system's sheet rejects too, and there is nothing to tell the reader then.
    more.addEventListener('click', () =>
      navigator.share({ title, url }).catch((e: DOMException) => {
        if (e.name !== 'AbortError') throw e;
      }),
    );
  }

  // A click outside the body lands on the dialog itself.
  sheet.addEventListener('click', (e) => e.target === sheet && sheet.close());

  document.querySelectorAll<HTMLButtonElement>('.share').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => {
      // Asked for when it is opened, so reading the page doesn't download it. The path alone also works on the dev server.
      if (picture) sheet.querySelector<HTMLImageElement>('.share-card')!.src = new URL(picture).pathname;
      label.textContent = 'Copy link';
      sheet.showModal();
    });
  });
}
