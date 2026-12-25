import { site } from '../data/site';

export interface Author {
  name: string;
  url?: string;
  /** A square picture under /public. */
  image?: string;
}

export const me: Author = { name: site.name, url: '/about/', image: '/avatar.jpg' };

/** The first one wrote it and the rest wrote it too. `me` in a post's list is mine. */
export const authorsOf = (list: ('me' | Author)[]): Author[] => list.map((a) => (a === 'me' ? me : a));

/** "Ana", "Ana and Brais", "Ana, Brais and Carme". */
export const namesOf = (authors: Author[]) => new Intl.ListFormat('en-GB').format(authors.map((a) => a.name));
