import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../theme';

export const TOP_ACCENT = '#e8633a';
export const TOP_INK = '#0e1a33';
export const TOP_MUTED = '#6b7385';
const HAIRLINE = '#e7e5ec';
/** A card's width in Home's sideways row. */
export const ROW_CARD_WIDTH = 168;

export const cardStyles = StyleSheet.create({
  card: {
    padding: spacing.s12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: HAIRLINE,
    backgroundColor: colors.background,
  },
  inRow: { width: ROW_CARD_WIDTH },
  inGrid: { width: '48%' },
  pressed: { opacity: 0.85 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: { width: 52, height: 52, borderRadius: 26 },
  avatarText: { color: '#ffffff', ...typography.body, fontWeight: '700' },
  tick: {
    position: 'absolute',
    right: -3,
    bottom: -3,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1, color: TOP_INK, ...typography.bodySmall, fontWeight: '600' },
  craft: { color: TOP_MUTED, ...typography.caption, marginTop: spacing.s12 },
  foot: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { color: TOP_INK, ...typography.bodySmall, fontWeight: '600' },
  events: { color: TOP_MUTED, ...typography.caption, marginTop: 2 },
  go: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#f4f3f7',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export const screenStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafafb' },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.s12,
  },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1a2e5a',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: TOP_INK,
    ...typography.body,
    fontWeight: '600',
  },
  spacer: { width: 44 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.s12,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  centre: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.s12,
    padding: spacing.lg,
  },
  muted: { color: TOP_MUTED, ...typography.bodySmall, textAlign: 'center' },
  retry: {
    height: 42,
    paddingHorizontal: spacing.lg,
    borderRadius: 21,
    borderWidth: 1.5,
    borderColor: TOP_ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryText: { color: TOP_ACCENT, ...typography.buttonSmall },
  /* Clear air between the heading and the cards, as Home's other rows. */
  rowScroll: { marginTop: spacing.s12, flexGrow: 0 },
  row: { paddingHorizontal: spacing.md, gap: spacing.s12, paddingBottom: 2 },
});
