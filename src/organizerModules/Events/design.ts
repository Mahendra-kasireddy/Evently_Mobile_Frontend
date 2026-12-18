/** Events on the customer Home's palette, plus one tone per booking status. */
export {
  ORG_ACCENT,
  ORG_ACTION_GRADIENT,
  ORG_INK,
  ORG_ORB_COLORS,
} from '../Shared/palette';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';
import type { ImageSourcePropType } from 'react-native';
import type { OccasionArtKey } from '../../Components/OccasionArt';
import type { StatusTone } from './types';

export const STATUS_TONE: Record<StatusTone, { ink: string; soft: string }> = {
  amber: { ink: '#b7790a', soft: '#fdf3dc' },
  green: { ink: '#1f9d6b', soft: '#e7f6ee' },
  blue: { ink: '#2b6fd6', soft: '#eaf1fd' },
  grey: { ink: '#6b7385', soft: '#f3f3f6' },
  red: { ink: '#e0533d', soft: '#fdecea' },
};

/**
 * The photo at the top of each event card, by occasion — the same pictures
 * the customer's workspace uses, so an event looks the same on both sides.
 * Housewarming has no photograph bundled yet, so it uses the floral spray.
 */
export const EVENT_PHOTO: Record<OccasionArtKey, ImageSourcePropType> = {
  wedding: require('../../assets/images/login_hero.webp'),
  birthday: require('../../assets/images/login_hero_birthday.webp'),
  naming: require('../../assets/images/login_hero_naming.jpg'),
  anniversary: require('../../assets/images/MrandMrs.webp'),
  corporate: require('../../assets/images/Corporate.jpeg'),
  housewarming: require('../../assets/images/flowers_workspace.webp'),
};

/** The dark wash at the foot of a card photo, so its badges read. */
export const PHOTO_SCRIM: [string, string] = ['#0e1a33', '#0e1a33'];

/** Search bar, back button and chips. */
export const SEARCH_LOOK = {
  chipOn: '#241b2f',
  chipOnText: '#ffffff',
  badge: 'rgba(28,19,38,0.82)',
} as const;
