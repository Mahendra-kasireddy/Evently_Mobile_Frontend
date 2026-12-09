/**
 * The organizer Home's look: the customer Home's "Marigold Hour" palette, so
 * the two sides read as one app, plus a colour per stat tile.
 */
export {
  HOME_ACCENT as ORG_ACCENT,
  HOME_ACTION_GRADIENT as ORG_ACTION_GRADIENT,
  HOME_INK as ORG_INK,
  HOME_ORB_COLORS as ORG_ORB_COLORS,
} from '../../modules/Home/design';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';

/** Each stat tile's icon and its tint. */
export const STAT_LOOK = {
  enquiries: { icon: 'message-text-outline', ink: '#6d4df2', soft: '#efeaff' },
  bookings: { icon: 'calendar-check-outline', ink: '#0f8a68', soft: '#dff2ea' },
  earnings: { icon: 'wallet-outline', ink: '#c7741a', soft: '#fdeccf' },
  rating: { icon: 'star-outline', ink: '#d35d7e', soft: '#fbe4ea' },
} as const;

/** The tier medal's colours. */
export const TIER_LOOK: Record<
  string,
  { ink: string; soft: string; gradient: [string, string] }
> = {
  Silver: { ink: '#5d6674', soft: '#eef0f3', gradient: ['#c9ced6', '#8a93a1'] },
  Gold: { ink: '#a8730f', soft: '#fdf0cf', gradient: ['#ffd877', '#d99a1e'] },
  Platinum: {
    ink: '#3557a8',
    soft: '#e5ebf8',
    gradient: ['#b8c8ef', '#5a76c4'],
  },
};

/** "Needs you now" rows. */
export const NEEDS_LOOK = {
  quote: { icon: 'message-reply-text-outline', ink: '#6d4df2', soft: '#efeaff' },
  confirm: { icon: 'calendar-alert', ink: '#c7741a', soft: '#fdeccf' },
} as const;

/** The quick-action circles. */
export const QUICK_LOOK = {
  calendar: { icon: 'calendar-month-outline', ink: '#e2552f', soft: '#fde7dc' },
  subvendors: { icon: 'account-group-outline', ink: '#0f8a68', soft: '#dff2ea' },
  tickets: { icon: 'ticket-confirmation-outline', ink: '#6d4df2', soft: '#efeaff' },
  coupons: { icon: 'ticket-percent-outline', ink: '#c2416b', soft: '#fbe4ea' },
} as const;
