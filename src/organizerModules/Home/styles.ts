import { Platform, StyleSheet } from 'react-native';
import {
  fontWeights,
  headingWeights,
  spacing,
  textColor,
  typography,
  sectionTitle,
  sectionLink,
  TAG,
} from '../../theme';
import { ORG_ACCENT, ORG_INK, ORG_PAPER } from './design';

/** The customer Home's lifted white card. */
const cardShadow = Platform.select({
  ios: {
    shadowColor: ORG_INK.night,
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
  },
  android: { elevation: 3 },
  default: {},
}) as object;

const card = {
  backgroundColor: ORG_PAPER.card,
  borderRadius: 22,
  borderWidth: 1,
  borderColor: ORG_PAPER.hairline,
  ...cardShadow,
};

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ORG_PAPER.canvas },
  /* Clears the floating tab bar. */
  content: { paddingBottom: spacing.s40 * 2 + spacing.lg },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
  },
  loadingTitle: { color: ORG_INK.ink, marginTop: spacing.sm },
  muted: { color: ORG_INK.inkSoft, textAlign: 'center' },
  section: { marginTop: spacing.s20, paddingHorizontal: spacing.md },
  /* A section whose content runs edge to edge (a sideways list). */
  sectionWide: { marginTop: spacing.lg },
  sectionPad: { paddingHorizontal: spacing.md },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.s12,
  },
  sectionTitle: { color: textColor.textPrimary, ...sectionTitle },
  sectionAction: { color: ORG_ACCENT.saffron, ...sectionLink },
});

export const headerStyles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
});

export const goLiveStyles = StyleSheet.create({
  card: { ...card, padding: spacing.md, gap: spacing.s12, overflow: 'hidden' },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.s12 },
  badge: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  headText: { flex: 1, minWidth: 0 },
  title: { color: ORG_INK.ink, ...typography.h3 },
  body: { color: ORG_INK.inkSoft, ...typography.bodySmall, marginTop: 2 },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: ORG_PAPER.well,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 4, overflow: 'hidden' },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  count: { color: ORG_INK.inkSoft, ...typography.caption },
  next: {
    color: ORG_ACCENT.saffron,
    ...typography.caption,
    ...fontWeights.bold,
    flexShrink: 1,
  },
  percent: { color: ORG_INK.ink, ...typography.caption, ...fontWeights.bold },
});

export const taskStyles = StyleSheet.create({
  card: { ...card, paddingVertical: spacing.xs },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.s12,
  },
  divider: { borderTopWidth: 1, borderTopColor: ORG_PAPER.hairline },
  box: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: ORG_PAPER.hairline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxOn: { backgroundColor: ORG_ACCENT.jade, borderColor: ORG_ACCENT.jade },
  title: { flex: 1, color: ORG_INK.ink, ...typography.body },
  titleDone: { color: ORG_INK.inkFaint, textDecorationLine: 'line-through' },
  count: { color: ORG_INK.inkSoft, ...typography.caption },
});

export const tierStyles = StyleSheet.create({
  card: {
    ...card,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s12,
  },
  medal: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  body: { flex: 1, minWidth: 0, gap: 6 },
  tier: { color: ORG_INK.ink, ...typography.h3 },
  line: { color: ORG_INK.inkSoft, ...typography.caption },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: ORG_PAPER.well,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 3 },
});

export const quickStyles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  wrap: { flex: 1 },
  item: { alignItems: 'center', gap: 6 },
  circle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: ORG_INK.ink, ...typography.caption, ...fontWeights.semibold },
});

export const weekStyles = StyleSheet.create({
  card: { ...card, padding: spacing.s12, gap: spacing.xs },
  strip: { flexDirection: 'row', gap: 4, marginBottom: spacing.xs },
  day: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: 14,
    gap: 2,
  },
  dayToday: { backgroundColor: ORG_ACCENT.saffron },
  weekday: { color: ORG_INK.inkFaint, ...typography.label },
  date: { color: ORG_INK.ink, ...typography.h3, ...headingWeights.bold },
  todayText: { color: '#ffffff' },
  dot: { width: 5, height: 5, borderRadius: 3, marginTop: 2 },
  dotOn: { backgroundColor: ORG_ACCENT.saffron },
  dotToday: { backgroundColor: '#ffffff' },
  empty: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: ORG_PAPER.hairline,
  },
  emptyText: { color: ORG_INK.inkSoft, ...typography.caption },
  event: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s12,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: ORG_PAPER.hairline,
  },
  pressed: { opacity: 0.6 },
  tile: {
    width: 44,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ORG_ACCENT.marigoldSoft,
  },
  tileDay: {
    color: ORG_ACCENT.saffron,
    ...typography.h3,
    ...headingWeights.bold,
  },
  tileMonth: { color: ORG_ACCENT.saffron, ...typography.label },
  eventText: { flex: 1, minWidth: 0, gap: 1 },
  eventTitle: {
    color: ORG_INK.ink,
    ...typography.body,
    ...fontWeights.semibold,
  },
  eventMeta: { color: ORG_INK.inkSoft, ...typography.caption },
});

export const overviewStyles = StyleSheet.create({
  wrap: { gap: spacing.md },
  top: { gap: 2 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: { color: ORG_INK.inkSoft, ...typography.overline },
  link: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  linkText: { color: ORG_ACCENT.saffron, ...sectionLink },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  amount: { color: ORG_INK.ink, ...typography.display },
  change: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    height: TAG.height,
    paddingHorizontal: TAG.padX,
    borderRadius: TAG.radius,
  },
  changeUp: { backgroundColor: ORG_ACCENT.jadeSoft },
  changeDown: { backgroundColor: '#fde4df' },
  changeText: { ...typography.label, ...fontWeights.bold },
  upText: { color: ORG_ACCENT.jade },
  downText: { color: '#c2361f' },
  hint: { color: ORG_INK.inkFaint, ...typography.caption },
  stats: {
    flexDirection: 'row',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: ORG_PAPER.hairline,
  },
  stat: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  statSplit: {
    paddingLeft: spacing.sm,
    borderLeftWidth: 1,
    borderLeftColor: ORG_PAPER.hairline,
  },
  pressed: { opacity: 0.6 },
  statIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statText: { flexShrink: 1, minWidth: 0 },
  statValue: { color: ORG_INK.ink, ...typography.h3, ...headingWeights.bold },
  statLabel: {
    color: ORG_INK.inkSoft,
    ...typography.overline,
    textTransform: 'none',
    letterSpacing: 0,
    fontFamily: typography.caption.fontFamily,
  },
});

export const needsStyles = StyleSheet.create({
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.s12,
  },
  title: { color: ORG_INK.ink, ...sectionTitle },
  pulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: ORG_ACCENT.sindoor,
  },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 48,
    paddingLeft: 6,
    paddingRight: spacing.s12,
    borderRadius: 24,
  },
  pillIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  pillText: { ...typography.bodySmall, ...fontWeights.semibold },
  pillCount: { ...typography.bodySmall, ...fontWeights.bold },
});
