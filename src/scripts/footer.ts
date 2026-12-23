/** What the time in A Coruña says about whether I'm going to answer. */
const said = (hour: number, weekend: boolean) => {
  if (hour < 3) return 'I should be in bed.';
  if (hour < 8) return "If I'm awake, something is on fire.";
  if (hour < 14) return weekend ? 'Weekend, so probably still coding.' : 'I should be in class.';
  if (hour < 16) return "I'm having lunch.";
  if (hour < 21) return 'Good time to write to me.';
  return 'Best hours to code.';
};

const HACKUDC = ['2027-02-26', '2027-02-27', '2027-02-28'];

function now() {
  const format = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    dateStyle: 'short',
    timeStyle: 'short',
    hourCycle: 'h23',
  });
  const weekday = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short' }).format();
  const parts = Object.fromEntries(format.formatToParts().map((p) => [p.type, p.value]));
  const day = `${parts.year}-${parts.month}-${parts.day}`;
  const comment = HACKUDC.includes(day) ? "HackUDC is on right now, I'm not sleeping." : said(Number(parts.hour), weekday.startsWith('S'));
  return `It's ${parts.hour}:${parts.minute} in A Coruña. ${comment}`;
}

/** The way out is the way in, or Escape. */
function setupComic(wordmark: HTMLElement) {
  const root = document.documentElement;
  const toggle = (on = !('comic' in root.dataset)) => {
    if (on) root.dataset.comic = '';
    else delete root.dataset.comic;
  };

  let typed = '';
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
    if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
    typed = (typed + e.key.toLowerCase()).slice(-5);
    if (typed === 'comic') toggle();
  });

  let presses: number[] = [];
  wordmark.addEventListener('click', (e) => {
    presses = [...presses.filter((t) => e.timeStamp - t < 2000), e.timeStamp];
    if (presses.length < 5) return;
    presses = [];
    toggle();
  });
}

export function setupFooter() {
  const line = document.querySelector<HTMLElement>('#now');
  const wordmark = document.querySelector<HTMLElement>('.site-footer .wordmark');
  if (!line || !wordmark) return;

  const tell = () => {
    line.textContent = now();
    setTimeout(tell, 60_000 - (Date.now() % 60_000));
  };
  tell();
  setupComic(wordmark);

  if (!sessionStorage.getItem('hey')) {
    sessionStorage.setItem('hey', '1');
    console.log("hey there! i'm dani 🌻\n\nThe code of this page: https://github.com/danicallero/dani-dot-md\nDon't type \"comic\".");
  }
}
