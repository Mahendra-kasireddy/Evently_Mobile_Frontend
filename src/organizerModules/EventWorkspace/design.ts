/** The event workspace on the organizer palette (see Shared/palette). */
export { ORG_ACCENT, ORG_INK, ORG_ORB_COLORS } from '../Shared/palette';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';
import type { StatusTone } from './types';

export const STATUS_TONE: Record<StatusTone, { ink: string; soft: string }> = {
  amber: { ink: '#b7790a', soft: '#fdf3dc' },
  green: { ink: '#1f9d6b', soft: '#e7f6ee' },
  blue: { ink: '#2b6fd6', soft: '#eaf1fd' },
  grey: { ink: '#6b7385', soft: '#f3f3f6' },
  red: { ink: '#e0533d', soft: '#fdecea' },
};

/** The dot beside each task column. */

export const DANGER = '#e0533d';
export const DANGER_SOFT = '#fdecea';
export const URGENT_FILL = '#fffaf4';
export const URGENT_EDGE = '#f5c9a8';
export const WARM_INK = '#b7790a';
export const OVERLAY = 'rgba(28,19,38,0.45)';
export const WHITE = '#ffffff';

/** The hero photo by occasion — the same pictures as the Events cards. */
export { EVENT_PHOTO } from '../Events/design';
