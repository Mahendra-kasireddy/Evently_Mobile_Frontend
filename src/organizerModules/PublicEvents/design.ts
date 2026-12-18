/** Public events on the customer Home's palette: ivory paper, white cards, marigold for "do this". */
export { ORG_ACCENT, ORG_INK, ORG_ORB_COLORS } from '../Shared/palette';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';
import type { Tone } from './types';

export const STATUS_TONE: Record<Tone, { ink: string; soft: string }> = {
  amber: { ink: '#b7790a', soft: '#fdf3dc' },
  green: { ink: '#1f9d6b', soft: '#e7f6ee' },
  blue: { ink: '#2b6fd6', soft: '#eaf1fd' },
  grey: { ink: '#6b7385', soft: '#f3f3f6' },
  red: { ink: '#e0533d', soft: '#fdecea' },
};

export const DANGER = '#e0533d';
export const DANGER_SOFT = '#fdecea';
export const WARN_INK = '#b7790a';
export const OVERLAY = 'rgba(28,19,38,0.45)';
export const WHITE = '#ffffff';
