/** hackOS week by week, Monday to Sunday, from July 3rd to December 23rd, 2026. Tokens in millions. */
export const firstMonday = '2026-06-29';
export const from = '2026-07-03';
export const until = '2026-12-23';

export const commits = [102, 171, 311, 71, 56, 102, 46, 205, 388, 155, 181, 257, 135, 94, 353, 313, 149, 91, 139, 412, 194, 151, 298, 476, 652, 368];
/** From the logs of Codex, Claude Code, OpenCode and Copilot. Claude Code's only go back to November 20th. */
export const logged = [60, 241, 662, 53, 496, 278, 2, 186, 3460, 152, 1043, 1202, 417, 476, 298, 396, 104, 140, 541, 703, 450, 540, 1137, 2568, 4035, 2412];
/** Claude Code before that: half of its daily summary, which counts replies more than once, or else the messages of the week times 1.75 million, the lowest weekly average in the logs. */
export const estimated = [133, 194, 681, 168, 37, 107, 199, 1083, 321, 285, 31, 0, 0, 0, 2631, 795, 1013, 372, 297, 683, 392, 0, 0, 0, 0, 0];

export const about: Record<number, string> = {
  2: 'Mobile app and offline scanners',
  8: 'End-to-end tests for the event day',
  14: 'Live Activities, projects and the offsite at Anceu',
  19: 'Help desk and editions',
  24: 'Company portal and design system',
};
