import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../theme';

export const HERO_HEIGHT = 300;
export const INK = '#0e1a33';
export const MUTED = '#6b7385';
const HAIRLINE = '#ece8f2';

/* The workspace as one event page: photo, a card of facts, then rows. */
export const ev = StyleSheet.create({
  hero: { height: HERO_HEIGHT, backgroundColor: '#1b1438' },
  heroImage: { width: '100%', height: '100%' },
  fill: { ...StyleSheet.absoluteFill },
  /* Close on the left; share on the right — glass discs over the photo. */
  topRow: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  glass: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glassCol: { gap: spacing.s12 },

  /* The card that rises over the photo. */
  card: {
    marginTop: -56,
    marginHorizontal: spacing.md,
    padding: spacing.md,
    borderRadius: 24,
    backgroundColor: colors.background,
    shadowColor: '#1b1446',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  status: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#f3f1f7',
  },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  statusText: { color: INK, ...typography.caption, fontWeight: '600' },
  title: { color: INK, ...typography.h1, marginTop: spacing.s12 },
  fact: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: spacing.s12,
  },
  factText: { flex: 1, color: INK, ...typography.bodySmall },
  factMuted: { color: MUTED },

  /* "Your Guests": faces with an opened/not-yet dot, then +N. */
  guestsLabel: {
    color: INK,
    ...typography.body,
    fontWeight: '600',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  guestsRow: { flexDirection: 'row', alignItems: 'center' },
  face: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  faceShift: { marginLeft: -10 },
  faceText: { color: '#ffffff', ...typography.bodySmall, fontWeight: '700' },
  faceDot: {
    position: 'absolute',
    top: 1,
    right: 1,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: colors.background,
  },
  dotOpened: { backgroundColor: '#22c55e' },
  dotWaiting: { backgroundColor: '#b8bcc8' },
  faceMore: { backgroundColor: '#f3f1f7' },
  faceMoreText: { color: INK, ...typography.caption, fontWeight: '600' },
  faceAdd: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#c9c3d6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  guestsNote: {
    flex: 1,
    color: MUTED,
    ...typography.caption,
    marginLeft: spacing.s12,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: HAIRLINE,
    marginVertical: spacing.md,
  },
  about: { color: MUTED, ...typography.bodySmall },

  /* Three numbers, each under a round coloured mark. */
  stats: {
    flexDirection: 'row',
    marginHorizontal: spacing.md,
    marginTop: spacing.s12,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: 22,
    backgroundColor: colors.background,
  },
  stat: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 6,
  },
  statRule: { borderLeftWidth: 1, borderLeftColor: HAIRLINE },
  statMark: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statText: { flex: 1 },
  statValue: { ...typography.h3 },
  statLabel: { color: MUTED, ...typography.caption },

  /* Invitation and Ideas: one tappable row each, no buttons. */
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s12,
    marginHorizontal: spacing.md,
    marginTop: spacing.s12,
    padding: spacing.s12,
    borderRadius: 20,
    backgroundColor: colors.background,
  },
  rowThumb: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  rowImage: { width: 56, height: 56 },
  thumbInvite: { backgroundColor: '#fff0e8' },
  thumbIdeas: { backgroundColor: '#f1ecff' },
  stateAlert: { color: '#e8633a' },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { color: INK, ...typography.body, fontWeight: '600' },
  rowState: { ...typography.caption, fontWeight: '600' },
  rowNote: { color: MUTED, ...typography.caption },
  quote: {
    marginTop: 4,
    paddingLeft: 8,
    borderLeftWidth: 2,
    borderLeftColor: '#e9def9',
  },
});
