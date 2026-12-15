import { StyleSheet } from 'react-native';
import { globalStyles } from '../../styles/globalStyles';
import {
  brand,
  colors,
  spacing,
  fontWeights,
  textColor,
  typography,
  sectionTitle,
} from '../../theme';
import {
  ORG_ACCENT,
  ORG_BAR,
  ORG_CANVAS,
  ORG_CHECK,
  ORG_GREEN,
  ORG_HAIRLINE,
  ORG_NAVY,
  ORG_TRACK,
} from './constants';

/** Every card on this screen shares one shape, so the column reads as one thing. */
const card = {
  backgroundColor: brand.surface,
  borderRadius: 18,
  borderWidth: 1,
  borderColor: ORG_HAIRLINE,
} as const;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ORG_CANVAS },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  loadingText: { color: textColor.textSecondary, marginTop: spacing.md },
  errorTitle: { color: ORG_NAVY, marginTop: spacing.md, textAlign: 'center' },
  errorText: {
    color: textColor.textError,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  retryButton: {
    ...globalStyles.row,
    gap: spacing.xs,
    marginTop: spacing.md,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: ORG_HAIRLINE,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  retryText: { color: ORG_ACCENT, ...fontWeights.bold },

  /** Section headings sit in the gutter; the cards they head are inset the same. */
  sectionHead: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.s12,
  },
  sectionTitle: { ...sectionTitle, color: ORG_NAVY },
  /** The rating block carries its own heading, so it needs the gap itself. */
  ratingSpacing: { marginTop: spacing.lg },
});

// ---------------------------------------------------------------------------
// Availability
// ---------------------------------------------------------------------------

export const availabilityStyles = StyleSheet.create({
  card: {
    ...globalStyles.row,
    gap: spacing.s12,
    marginHorizontal: spacing.md,
    marginTop: spacing.s12,
    padding: spacing.md,
    borderRadius: 18,
    backgroundColor: '#e9f3ee',
    borderWidth: 1,
    borderColor: '#d7e8df',
  },
  text: { flex: 1, gap: 3 },
  title: { color: textColor.textPrimary, ...fontWeights.semibold },
  detail: { color: '#476155' },
  hold: {
    borderRadius: 999,
    paddingVertical: 9,
    paddingHorizontal: spacing.md,
    backgroundColor: brand.surface,
    borderWidth: 1,
    borderColor: '#cfe2d8',
  },
  holdText: { color: ORG_GREEN, ...fontWeights.semibold },
});

// ---------------------------------------------------------------------------
// Assurances
// ---------------------------------------------------------------------------

export const assuranceStyles = StyleSheet.create({
  card: { ...card, marginHorizontal: spacing.md, marginTop: spacing.s12 },
  row: { ...globalStyles.row, gap: spacing.s12, padding: spacing.md },
  divider: {
    height: 1,
    backgroundColor: ORG_HAIRLINE,
    marginHorizontal: spacing.md,
  },
  text: { flex: 1, color: ORG_NAVY },
});

// ---------------------------------------------------------------------------
// What they handle
// ---------------------------------------------------------------------------

export const chipStyles = StyleSheet.create({
  wrap: {
    ...globalStyles.row,
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  chip: {
    ...globalStyles.row,
    gap: 6,
    borderRadius: 999,
    paddingVertical: 9,
    paddingHorizontal: spacing.s12,
    backgroundColor: brand.surface,
    borderWidth: 1,
    borderColor: ORG_HAIRLINE,
  },
  chipText: { color: ORG_NAVY },
});

// ---------------------------------------------------------------------------
// Rating
// ---------------------------------------------------------------------------

export const ratingStyles = StyleSheet.create({
  card: {
    ...card,
    ...globalStyles.row,
    alignItems: 'flex-start',
    gap: spacing.md,
    marginHorizontal: spacing.md,
    padding: spacing.md,
  },
  left: { alignItems: 'flex-start', gap: 4, minWidth: 92 },
  score: { color: ORG_NAVY, ...typography.display },
  stars: { ...globalStyles.row, gap: 1 },
  reviews: { color: ORG_ACCENT, ...fontWeights.semibold },
  bars: { flex: 1, gap: 6, paddingTop: 6 },
  barRow: { ...globalStyles.row, gap: spacing.sm },
  barStars: { color: brand.textMuted, width: 10 },
  track: {
    flex: 1,
    height: 7,
    borderRadius: 999,
    backgroundColor: ORG_TRACK,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 999, backgroundColor: ORG_BAR },
  barCount: { color: textColor.textSecondary, width: 26, textAlign: 'right' },

  emptyBody: { ...typography.body, color: textColor.textSecondary, flex: 1 },
});

/** The one review shown inline, as a taste of the full page. */
export const previewStyles = StyleSheet.create({
  card: {
    ...card,
    marginHorizontal: spacing.md,
    marginTop: spacing.s12,
    padding: spacing.md,
  },
  head: { ...globalStyles.row, gap: spacing.s12 },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: textColor.textOnPrimary },
  headText: { flex: 1, gap: 1 },
  name: { color: ORG_NAVY },
  context: { color: textColor.textSecondary },
  scoreRow: { ...globalStyles.row, gap: 3 },
  score: { color: ORG_NAVY, ...fontWeights.semibold },
  comment: { color: brand.textMuted, marginTop: spacing.s12 },
  all: {
    ...globalStyles.row,
    gap: 3,
    alignSelf: 'flex-start',
    marginTop: spacing.s12,
  },
  allText: { color: ORG_ACCENT },
});

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export const footerStyles = StyleSheet.create({
  bar: {
    backgroundColor: brand.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: ORG_HAIRLINE,
    paddingHorizontal: spacing.s20,
    paddingTop: spacing.s12,
    gap: spacing.sm,
  },
  row: { ...globalStyles.row, gap: spacing.md },
  left: { flex: 1, gap: 2 },
  typicalLabel: { color: brand.textMuted, ...typography.caption },
  typicalValue: { color: '#e8633a', ...typography.h3 },
  replyRow: { ...globalStyles.row, gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 999, backgroundColor: ORG_CHECK },
  reassurance: { color: brand.textMuted, ...typography.caption },
  cta: {
    ...globalStyles.row,
    justifyContent: 'center',
    gap: 6,
    height: 50,
    paddingHorizontal: spacing.lg,
    borderRadius: 25,
    backgroundColor: '#e8633a',
  },
  ctaBusy: { opacity: 0.7 },
  ctaDone: { backgroundColor: brand.disabledBg },
  ctaText: {
    color: textColor.textOnPrimary,
    ...typography.buttonSmall,
    ...fontWeights.semibold,
  },
  ctaDoneText: { color: textColor.textSecondary },
  error: { color: textColor.textError, ...typography.caption },
});

export const reviewsStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ORG_CANVAS },
  list: { padding: spacing.md, paddingBottom: spacing.xl },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  centeredIcon: {
    width: 64,
    height: 64,
    borderRadius: 22,
    backgroundColor: '#fdeee7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    ...typography.h2,
    color: ORG_NAVY,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  emptyBody: {
    ...typography.body,
    color: textColor.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  errorText: {
    color: textColor.textError,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  retryButton: {
    ...globalStyles.row,
    gap: spacing.xs,
    marginTop: spacing.md,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: ORG_HAIRLINE,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  retryText: { color: ORG_ACCENT, ...fontWeights.bold },
  more: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ORG_HAIRLINE,
    backgroundColor: colors.background,
    marginTop: 4,
  },
  moreText: { color: ORG_NAVY, ...typography.h3 },
});

export const summaryCardStyles = StyleSheet.create({
  card: {
    ...globalStyles.row,
    gap: spacing.lg,
    backgroundColor: colors.background,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: ORG_HAIRLINE,
    padding: spacing.md,
    marginBottom: 14,
  },
  left: { alignItems: 'center', flexShrink: 0 },
  score: { color: ORG_NAVY, ...typography.display },
  total: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    marginTop: 2,
  },
  bars: { flex: 1, gap: 7 },
  barRow: { ...globalStyles.row, gap: 10 },
  barStars: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    width: 10,
  },
  track: {
    flex: 1,
    height: 8,
    borderRadius: 999,
    backgroundColor: ORG_TRACK,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 999, backgroundColor: '#e8a33a' },
  barCount: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    minWidth: 22,
    textAlign: 'right',
  },

  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  tag: {
    ...globalStyles.row,
    gap: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: ORG_HAIRLINE,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  tagLabel: { color: ORG_NAVY, ...typography.body, ...fontWeights.medium },
  tagCount: { color: textColor.textSecondary, ...typography.body },
});

export const reviewCardStyles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: ORG_HAIRLINE,
    padding: spacing.md,
    marginBottom: 12,
  },
  head: { ...globalStyles.row, gap: 12 },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: textColor.textOnPrimary, ...typography.h3 },
  headText: { flex: 1 },
  name: { color: ORG_NAVY, ...typography.h3 },
  context: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    marginTop: 1,
  },
  stars: { ...globalStyles.row, gap: 3, flexShrink: 0 },
  comment: {
    color: textColor.textPrimary,
    ...typography.bodyLarge,
    marginTop: 12,
  },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  tag: {
    borderRadius: 999,
    backgroundColor: ORG_TRACK,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: { color: textColor.textSecondary, ...typography.label },
});

export const leaveReviewStyles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(14,26,51,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: ORG_CANVAS,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: spacing.lg,
    maxHeight: '90%',
  },
  grabber: {
    width: 40,
    height: 4,
    borderRadius: 999,
    backgroundColor: ORG_TRACK,
    alignSelf: 'center',
    marginTop: 10,
  },
  title: {
    color: ORG_NAVY,
    ...typography.h2,
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  subtitle: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    paddingHorizontal: spacing.md,
    marginTop: 4,
  },
  groupLabel: {
    color: textColor.textSecondary,
    ...typography.overline,
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
    marginBottom: 10,
  },
  starRow: { ...globalStyles.row, gap: 10, paddingHorizontal: spacing.md },
  starButton: { padding: 2 },
  starWord: { color: ORG_NAVY, ...typography.h3, marginLeft: 6 },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: spacing.md,
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: ORG_HAIRLINE,
    backgroundColor: colors.background,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipOn: { backgroundColor: ORG_NAVY, borderColor: ORG_NAVY },
  chipText: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    ...fontWeights.medium,
  },
  chipTextOn: { color: colors.onPrimary },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ORG_HAIRLINE,
    backgroundColor: colors.background,
    padding: spacing.md,
    marginHorizontal: spacing.md,
    minHeight: 110,
    textAlignVertical: 'top',
    color: textColor.textPrimary,
    ...fontWeights.regular,
  },
  permanence: {
    color: textColor.textSecondary,
    ...typography.caption,
    paddingHorizontal: spacing.md,
    marginTop: 12,
  },
  submit: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: ORG_ACCENT,
    marginHorizontal: spacing.md,
    marginTop: 12,
  },
  submitDisabled: { opacity: 0.45 },
  submitText: { color: textColor.textOnPrimary, ...typography.h3 },
  error: {
    color: textColor.textError,
    ...typography.caption,
    textAlign: 'center',
    marginTop: 8,
  },
});
