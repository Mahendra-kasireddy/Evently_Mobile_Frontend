/** Events on the customer Home's palette, plus one tone per booking status. */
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
import type { StatusTone } from './types';

export const STATUS_TONE: Record<StatusTone, { ink: string; soft: string }> = {
  amber: { ink: '#b8680f', soft: '#fdeccf' },
  green: { ink: '#0f7a5c', soft: '#dff2ea' },
  blue: { ink: '#2b5aa8', soft: '#e5ebf8' },
  grey: { ink: '#6b6275', soft: '#efedf1' },
  red: { ink: '#c2361f', soft: '#fde4df' },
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
export const PHOTO_SCRIM: [string, string] = ['#1c1326', '#1c1326'];

/** Search bar, back button and chips. */
export const SEARCH_LOOK = {
  chipOn: '#241b2f',
  chipOnText: '#ffffff',
  badge: 'rgba(28,19,38,0.82)',
} as const;
