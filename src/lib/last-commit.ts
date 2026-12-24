import { execFileSync } from 'node:child_process';

/** The commit this build was made from, or nothing outside of a git repository. */
const read = () => {
  try {
    const [hash, short, day, subject] = execFileSync('git', ['log', '-1', '--format=%H%n%h%n%cs%n%s'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n');
    const path = `danicallero/dani-dot-md/commit/${hash}`;
    // GitHub draws the picture of any commit at this address. The first part only has to be something.
    return { short, subject, date: new Date(day), href: `https://github.com/${path}`, image: `https://opengraph.githubassets.com/1/${path}` };
  } catch {
    return undefined;
  }
};

export const lastCommit = read();
