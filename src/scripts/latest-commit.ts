import { shortDate } from '../lib/dates';

/** My newest public commit in any repository. GitHub only searches default branches. */
const SEARCH = 'https://api.github.com/search/commits?q=author:danicallero+is:public&sort=committer-date&order=desc&per_page=1';
/** Without signing in, GitHub allows 10 searches a minute, so an answer is kept for a while. */
const KEEP = 5 * 60_000;

interface Commit {
  href: string;
  short: string;
  repo: string;
  day: string;
  subject: string;
}

async function ask(): Promise<Commit> {
  const kept = JSON.parse(sessionStorage.getItem('commit') ?? 'null');
  if (kept && Date.now() - kept.at < KEEP) return kept.commit;
  const answer = await fetch(SEARCH);
  if (!answer.ok) throw new Error(`GitHub answered ${answer.status}`);
  const [item] = (await answer.json()).items;
  const commit = {
    href: item.html_url,
    short: item.sha.slice(0, 7),
    repo: item.repository.full_name,
    day: item.commit.committer.date.slice(0, 10),
    subject: item.commit.message.split('\n')[0],
  };
  sessionStorage.setItem('commit', JSON.stringify({ at: Date.now(), commit }));
  return commit;
}

/** The footer comes with the commit of the build, and it stays if GitHub doesn't answer. */
export async function setupLatestCommit() {
  const line = document.querySelector<HTMLElement>('#last-commit');
  const link = line?.querySelector('a');
  if (!link) return;
  try {
    const { href, short, repo, day, subject } = await ask();
    const date = shortDate(new Date(day));
    link.href = href;
    link.textContent = short;
    line!.querySelector('.where')!.textContent = ` to ${repo.split('/')[1]}`;
    line!.querySelector('.when')!.textContent = date;
    // previews.json only knows the commit of the build, so this link brings its own card.
    Object.assign(link.dataset, {
      title: subject,
      text: `My last public commit, on ${date}.`,
      image: `https://opengraph.githubassets.com/1/${repo}/commit/${href.split('/').pop()}`,
    });
  } catch {
    // Offline or over the limit.
  }
}
