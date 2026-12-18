/** Academy on the customer Home's palette; its hero is jade, the colour of "trusted". */
export { ORG_ACCENT, ORG_INK, ORG_ORB_COLORS } from '../Shared/palette';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';

export const HERO_GRADIENT: [string, string] = ['#1f9d6b', '#1f9d6b'];
export const RING_TRACK = 'rgba(255,255,255,0.18)';
export const RING_FILL = '#8fe0bd';

/** Each stage's colour. */
export const STAGE_TINT: Record<
  1 | 2 | 3,
  { gradient: [string, string]; soft: string; ink: string }
> = {
  1: { gradient: ['#e8633a', '#e8633a'], soft: '#fde7dc', ink: '#e0533d' },
  2: { gradient: ['#2b6fd6', '#2b6fd6'], soft: '#eaf1fd', ink: '#2b6fd6' },
  3: { gradient: ['#e8a317', '#e8a317'], soft: '#fdf3dc', ink: '#b7790a' },
};
