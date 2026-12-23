export const site = {
  name: 'Daniel Callero Costales',
  short: 'Dani Callero',
  /** The name most people use, between the full one and the short one. */
  usual: 'Daniel Callero',
  domain: 'dani.md',
  url: 'https://dani.md',
  location: 'A Coruña, Spain',
  role: 'Computer Science student and developer',
  email: 'hi@dani.md',
  description:
    'Personal website of Daniel Callero Costales, also known as Daniel Callero or Dani Callero. Projects, blog and work building web and mobile software.',
  handle: '@danicallero_',
  /** Without a version GitHub answers with whatever photo I have there now. */
  avatar: 'https://avatars.githubusercontent.com/u/81188779?s=460',
  profiles: [
    'https://github.com/danicallero',
    'https://es.linkedin.com/in/daniel-callero-costales-807252270',
    'https://www.instagram.com/danicallero',
    'https://x.com/danicallero_',
  ],
};

export const nav = [
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
  { href: '/about/', label: 'About' },
];

export const links = [
  { label: 'GitHub', icon: 'github', href: 'https://github.com/danicallero' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://es.linkedin.com/in/daniel-callero-costales-807252270' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/danicallero' },
  { label: 'X', icon: 'x', href: 'https://x.com/danicallero_' },
  { label: 'PGP key', icon: 'key', href: '/daniel-callero-public-key.asc' },
] as const;

/** On Apple Music, with the covers and descriptions they have there. `speed` and `energy` are how the wave dances to each one. */
export const playlists = [
  { name: 'Vibecoding, but make it xick', href: 'https://music.apple.com/es/playlist/vibecoding-but-make-it-xick/pl.u-b3b8RMgHyMBBg6W', cover: '/music/vibecoding.webp', speed: 1.5, energy: 1.2 },
  { name: 'Dani’s iPod', about: 'dani’s essentials', href: 'https://music.apple.com/es/playlist/danis-ipod/pl.u-LdbqerrFxYvvKMG', cover: '/music/ipod.webp', speed: 1.1, energy: 1.05 },
  { name: 'Música Olívica', about: 'Las previas de un teenager en su tercera edad', lang: 'es', href: 'https://music.apple.com/es/playlist/m%C3%BAsica-ol%C3%ADvica/pl.u-6mo4ayKuB7XXpgq', cover: '/music/olivica.webp', speed: 2.1, energy: 1.6 },
  { name: 'sad dani', about: 'heartbroken and all that stuff…', href: 'https://music.apple.com/es/playlist/sad-dani/pl.u-PDb4zbDTLvppXYD', cover: '/music/sad.webp', speed: 0.35, energy: 0.4 },
];

/** Pressing the portrait goes through these and back to the first photo, the one from GitHub. */
export const dialogue = {
  hello: "hey there! i'm dani",
  lines: [
    { photo: '/me/dog.webp', says: "Here with Simba. He's the serious one." },
    { photo: '/me/vibecoding.webp', says: 'Here vibecoding. Standing up, for some reason.' },
    { photo: '/me/staff.webp', says: 'Here as staff at HackUDC 2026.' },
    { photo: '/me/hackupc.webp', says: 'Here at HackUPC, sunbathing to make up for zero hours of sleep.' },
    { photo: '/me/vr.webp', says: 'Here in Anceu, organizing HackUDC 2027.' },
    { photo: '/me/raquel.webp', says: 'Here in Yosemite with Raquel, my IT teacher. All of this is her fault.' },
    { photo: '/me/talk.webp', says: 'Here at CoruñaWTF, giving my first talk.' },
  ],
  /** One for each time round. The last one stays. */
  again: ['Again?', "They're the same photos, you know.", 'You must have something to do.'],
};

export const interests = [
  'Apps for iPhone, Android and the web',
  'Wallet tickets, Live Activities and everything else that lives outside the app',
  'Free software and the people around it',
  'Design, from websites to badges and posters',
];

/** About page. Same inline syntax as the projects: links and ^[margin notes]. */
export const bio = [
  "Dani for short. I'm restless and I love making things. I've been fascinated by technology for as long as I can remember, and writing code since primary school.",
  "In 2021 my IT teacher, Raquel, asked me if I felt like entering a competition. I said yes without a clue what I was getting into, and it ended up being [two weeks in Silicon Valley](/blog/the-trip-that-changed-my-life).",
  "Now I study Computer Science at the Universidade da Coruña, and most of my free time goes to [HackUDC](https://hackudc.com), the hackathon we organize at [GPUL](https://gpul.org). I joined to make posters and ended up making an app, the tickets and [the queue for the judging](/projects/fasttrack). This year I'm co-directing it with Miguel López López, on top of [hackOS](/projects/hackos), the platform I've been building since July.",
];

/** Under the bio. The first four are the ones on the page, and the rest take turns. Each is a square of 760 in `public/album`, so that nothing is cut by surprise. */
export const album = [
  { name: 'first-hackudc', caption: 'My first HackUDC', alt: 'Dani and a teammate on the floor of a corridor, looking at a laptop' },
  { name: 'organizers', caption: 'The people behind HackUDC 2026', alt: 'The organizers on the stage, in yellow shirts' },
  { name: 'anceu', caption: 'Getting HackUDC 2027 ready in Anceu', alt: 'Dani and a teammate working on their laptops at the same table, with a Monster in the middle' },
  { name: 'talk', caption: 'My first talk, at CoruñaWTF', alt: 'Dani pointing at a slide about the tools HackUDC used before' },
  { name: 'group', caption: 'HackUDC 2026 group photo', alt: 'Hundreds of people crowded around the stage of an auditorium, seen from the back row' },
  { name: 'crowd', caption: 'The HackUDC 2026 crowd', alt: 'People in the seats of an auditorium with their hands up' },
  { name: 'grading', caption: 'Mentors and staff grading projects', alt: 'A classroom with people sitting around, some in yellow shirts' },
  { name: 'mid-judging', caption: 'Checking if FastTrack was still up', alt: 'Organizers talking in a corridor of the faculty, one of them with an open laptop' },
  { name: 'magenta', caption: 'Arguing over shades of magenta', alt: 'Four people around a wooden table with laptops, lit by a table lamp' },
  { name: 'whiteboard', caption: 'Where hackOS started, March 2026', alt: 'A whiteboard titled HackOS with lists in Spanish of what it had to do' },
  { name: 'ferry', caption: 'Leaving San Francisco behind', alt: 'The wake of a ferry on the bay, with a bridge and the city behind' },
];
