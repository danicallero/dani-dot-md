/**
 * Teams with more than 90 minutes between two of their presentations, on average over 20 invented events of each kind.
 * From hackOS's `simulate-queue-draw.ts`, with the rest between rooms in both orders. None of it comes from a real event.
 */
export const waits = [
  { event: '60 teams, one room per challenge', before: 2.3, draw: 0 },
  { event: '60 teams, up to three rooms per challenge', before: 0, draw: 0 },
  { event: '150 teams, one room per challenge', before: 35.6, draw: 0.3 },
  { event: '150 teams, up to four rooms per challenge', before: 0.6, draw: 0 },
  { event: '150 teams, one room per challenge, each queue at its own pace', before: 49.3, draw: 27.2 },
];
