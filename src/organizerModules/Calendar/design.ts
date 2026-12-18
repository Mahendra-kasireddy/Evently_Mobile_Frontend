/** Calendar on the organizer palette, plus one tone per booking status. */
export { ORG_ACCENT, ORG_INK, ORG_ORB_COLORS } from '../Shared/palette';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';

/** Day-cell colours. */
export const DAY_LOOK = {
  booked: '#e8633a',
  bookedText: '#ffffff',
  blocked: '#f3f3f6',
  blockedInk: '#6b7385',
  picked: '#fdecea',
  pickedInk: '#e0533d',
  todayRing: '#e8633a',
  selected: '#0e1a33',
} as const;
