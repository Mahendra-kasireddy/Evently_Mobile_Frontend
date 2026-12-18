/**
 * The organizer Home's look: the customer Home's "Marigold Hour" palette, so
 * the two sides read as one app, plus a colour per stat tile.
 */
export {
  ORG_ACCENT,
  ORG_ACTION_GRADIENT,
  ORG_INK,
  ORG_ORB_COLORS,
} from '../Shared/palette';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';

/** The tier medal's colours. */
export const TIER_LOOK: Record<
  string,
  { ink: string; soft: string; gradient: [string, string] }
> = {
  Silver: { ink: '#5d6674', soft: '#eef0f3', gradient: ['#c9ced6', '#8a93a1'] },
  Gold: { ink: '#a8730f', soft: '#fdf0cf', gradient: ['#ffd877', '#d99a1e'] },
  Platinum: {
    ink: '#3557a8',
    soft: '#eaf1fd',
    gradient: ['#b8c8ef', '#5a76c4'],
  },
};
