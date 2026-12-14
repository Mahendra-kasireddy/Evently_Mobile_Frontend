import { Platform, StyleSheet } from 'react-native';
import { fontWeights, spacing, typography } from '../../theme';

/** The reference's near-black page and its white type. */
export const PAGE = '#0b0b10';
export const INK = '#ffffff';
export const SCRIM = '#000000';
/** Your events and coupons keep the app's white page. */
export const LIGHT_PAGE = '#ffffff';

/**
 * Tile heights per column, cycled row by row. The columns start on different
 * heights so the grid staggers like the reference rather than lining up.
 */
export const TILE_HEIGHTS: [number[], number[]] = [
  [250, 220, 240],
  [200, 250, 225],
];

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PAGE },
  containerLight: { backgroundColor: LIGHT_PAGE },
  countTextLight: { color: '#6b6275' },
  messageTextLight: { color: '#6b6275' },
  ghostLight: { backgroundColor: '#f3f3f6' },
  /* Your events: the deck, set in from the edges as on its own screen. */
  deck: { paddingHorizontal: spacing.xs },
  /* Coupons: their cards, one per row. */
  offers: { gap: spacing.s12, paddingHorizontal: spacing.xs },
  /* Events near you: Home's card, one per row at full width. */
  events: { gap: spacing.md, paddingHorizontal: spacing.xs },
  eventCard: { width: '100%' },
  /* The wishlist heart on a photo tile, on a soft dark disc. */
  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.28)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.s12,
  },
  back: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -6,
  },
  title: { flex: 1, color: INK, ...typography.h3, ...fontWeights.medium },
  count: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.s12,
  },
  countText: { color: INK, ...typography.bodySmall, ...fontWeights.semibold },
  content: { paddingHorizontal: spacing.s12, paddingBottom: spacing.s40 * 2 },
  grid: { flexDirection: 'row', gap: spacing.s12 },
  column: { flex: 1, gap: spacing.s12 },
  tile: { borderRadius: 18, overflow: 'hidden' },
  pressed: { opacity: 0.85 },
  photo: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  initialsWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  initials: {
    color: 'rgba(255,255,255,0.92)',
    ...typography.display,
    textAlign: 'center',
    paddingHorizontal: spacing.sm,
  },
  scrim: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '55%' },
  caption: {
    position: 'absolute',
    left: spacing.s12,
    right: spacing.s12,
    bottom: spacing.s12,
  },
  name: { color: INK, ...typography.body, ...fontWeights.semibold },
  sub: { color: 'rgba(255,255,255,0.75)', ...typography.caption, marginTop: 1 },
  ghost: { borderRadius: 18, backgroundColor: '#1b1b24' },
  message: {
    alignItems: 'center',
    paddingTop: spacing.s40 * 2,
    gap: spacing.md,
  },
  messageText: {
    color: 'rgba(255,255,255,0.7)',
    ...typography.body,
    textAlign: 'center',
  },
  retry: {
    paddingHorizontal: spacing.lg,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  retryText: { color: PAGE, ...typography.bodySmall, ...fontWeights.bold },
  fab: { position: 'absolute', right: spacing.md, bottom: spacing.xl },
  fabButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e0243c',
    ...Platform.select({
      ios: {
        shadowColor: '#e0243c',
        shadowOpacity: 0.45,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      },
      android: { elevation: 8 },
      default: {},
    }),
  },
});
