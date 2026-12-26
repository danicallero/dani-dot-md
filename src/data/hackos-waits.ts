/**
 * Teams with more than 90 minutes between two of their presentations, out of 150, with one room per challenge.
 * Averages over 20 invented events, from hackOS's `simulate-queue-draw.ts`, with the rest between rooms in both orders.
 * None of it comes from a real event. `label` replaces a figure too small to round.
 */
export const waits = [
  { event: 'If everything goes as planned', before: { teams: 35.6 }, draw: { teams: 0.3, label: 'Fewer than 1' } },
  { event: 'If some queues run early and others late', before: { teams: 49.3 }, draw: { teams: 27.2 } },
];
