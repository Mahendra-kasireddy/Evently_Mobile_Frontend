/** Go-live setup on the customer app's look: Home's ivory paper, ink and marigold action. */
export { ORG_ACCENT, ORG_INK, ORG_ORB_COLORS } from '../Shared/palette';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';

/** The status card's tone per lifecycle phase. */
export const PHASE_TONE = {
  submitted: { icon: 'clock-outline', gradient: ['#2b6fd6', '#2b6fd6'] },
  approved: { icon: 'check-decagram', gradient: ['#1f9d6b', '#1f9d6b'] },
  rejected: { icon: 'close-circle-outline', gradient: ['#e0533d', '#e0533d'] },
  pending: { icon: 'account-clock-outline', gradient: ['#e8a317', '#e8a317'] },
} as const satisfies Record<
  string,
  { icon: string; gradient: readonly [string, string] }
>;

/** The changes-requested banner. */
export const CHANGES_TONE = {
  ink: '#b7790a',
  soft: '#fdf3dc',
  border: '#f6d59a',
} as const;

/** Errors and the rejected banner. */
export const DANGER = {
  ink: '#e0533d',
  soft: '#fdecea',
  border: '#e0533d',
} as const;
