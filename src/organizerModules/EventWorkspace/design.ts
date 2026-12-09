/** The event workspace on the customer Home's palette: ivory paper, white cards, marigold for "do this". */
export {
  HOME_ACCENT as ORG_ACCENT,
  HOME_ACTION_GRADIENT as ORG_ACTION_GRADIENT,
  HOME_INK as ORG_INK,
  HOME_ORB_COLORS as ORG_ORB_COLORS,
} from '../../modules/Home/design';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';
import type { ImageSourcePropType } from 'react-native';
import type { OccasionArtKey } from '../../Components/OccasionArt';
import type { StatusTone, TaskStatus } from './types';

export const STATUS_TONE: Record<StatusTone, { ink: string; soft: string }> = {
  amber: { ink: '#b8680f', soft: '#fdeccf' },
  green: { ink: '#0f7a5c', soft: '#dff2ea' },
  blue: { ink: '#2b5aa8', soft: '#e5ebf8' },
  grey: { ink: '#6b6275', soft: '#efedf1' },
  red: { ink: '#c2361f', soft: '#fde4df' },
};

/** The dot beside each task column. */
export const COLUMN_DOT: Record<TaskStatus, string> = {
  todo: '#a39aa9',
  in_progress: '#e9782b',
  done: '#1e8a6e',
};

export const DANGER = '#c2361f';
export const DANGER_SOFT = '#fde4df';
export const URGENT_FILL = '#fffaf4';
export const URGENT_EDGE = '#f5c9a8';
export const WARM_INK = '#8a5410';
export const OVERLAY = 'rgba(28,19,38,0.45)';
export const WHITE = '#ffffff';

/** The hero photo by occasion — the same pictures as the Events cards. */
export { EVENT_PHOTO } from '../Events/design';
export type HeroPhoto = Record<OccasionArtKey, ImageSourcePropType>;

/** The scrim over the hero photo: night at the foot, so white type reads. */
export const HERO_SCRIM: [string, string] = ['#1c1326', '#1c1326'];

/** The tinted tiles beside each detail row. */
export const DETAIL_TINT = {
  date: { ink: '#e2552f', soft: '#fde7dc' },
  customer: { ink: '#c2416b', soft: '#fbe4ea' },
  venue: { ink: '#0f8a68', soft: '#dff2ea' },
} as const;

/** The two customer tiles: soft wash, ink, and the blossom in their corner. */
export const LINK_TINT = {
  invitation: {
    soft: '#fbe4ea',
    ink: '#c2416b',
    petal: '#e0638d',
    stem: '#9b3b5c',
  },
  ideas: { soft: '#fdeccf', ink: '#c7741a', petal: '#f2a63b', stem: '#a35d10' },
} as const;
