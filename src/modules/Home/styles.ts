import { Dimensions, Platform, StyleSheet } from 'react-native';
import { globalStyles } from '../../styles/globalStyles';
import {
  colors,
  spacing,
  fontWeights,
  textColor,
  typography,
  sectionTitle,
  sectionLink,
} from '../../theme';
import { HOME_ACCENT, HOME_INK, HOME_PAPER } from './design';
import {
  BOOKED_CARD_PHOTO_BG,
  BOOKED_STEP_DONE_COLOR,
  BOOKED_STEP_PENDING_COLOR,
  CATEGORY_ICON_BADGE_COLOR,
  HERO_ACCENT_COLOR,
  HERO_ACCENT_WARM_COLOR,
  HERO_BACKGROUND_COLOR,
  HERO_DECOR_CIRCLE_COLOR,
  HERO_FIELD_ICON_BG,
  HOME_ACCENT_SOFT,
  HOME_GREEN,
  HOME_HAIRLINE,
  HOME_NAVY,
  HOME_NAVY_DEEP,
  HOME_TRACK,
} from './constants';

/**
 * How far the content sheet is pulled up over the photograph's bottom edge.
 *
 * Exported because two places have to agree on it — the sheet's negative
 * margin and the test that pins the lift — and a number typed twice is a
 * number that drifts.
 */
export const HERO_PHOTO_OVERLAP = 30;

/** The hero band's fixed height: photograph, header and headline. */
export const HERO_PHOTO_HEIGHT = 318;

export const styles = StyleSheet.create({
  /** Holds whichever state Home is in, plus the one name prompt. */
  root: { flex: 1, backgroundColor: HOME_PAPER.canvas },
  container: { flex: 1, backgroundColor: HOME_PAPER.canvas },
  scroll: { flex: 1 },
  content: { paddingBottom: spacing.xl },
  /*
   * The opaque ivory sheet every row below the photograph sits on, pulled up
   * over the picture's bottom edge. `flexGrow` so a short feed still covers
   * the fold rather than leaving the photo showing under it.
   */
  sheet: {
    flexGrow: 1,
    marginTop: -HERO_PHOTO_OVERLAP,
    paddingTop: spacing.xs,
    backgroundColor: HOME_PAPER.canvas,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  loadingTitle: {
    ...typography.h2,
    color: textColor.textPrimary,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  loadingText: {
    color: textColor.textSecondary,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  errorText: { color: textColor.textError, textAlign: 'center' },
});

export const homeHeroPhotoStyles = StyleSheet.create({
  wrap: {
    /* A fixed band, not a backdrop: the picture is at the top and nowhere
       else. Deep enough for a two-line editorial headline under the header. */
    height: HERO_PHOTO_HEIGHT,
    backgroundColor: HOME_INK.night,
    overflow: 'hidden',
  },
  /* The header and the headline float over the picture; the safe-area inset
     pads them clear of the notch without insetting the image itself. */
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  copy: {
    marginTop: 'auto',
    paddingHorizontal: spacing.md + 4,
    paddingBottom: HERO_PHOTO_OVERLAP + 22,
  },
  eyebrow: {
    ...typography.overline,
    color: HOME_ACCENT.marigold,
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  headline: {
    ...typography.display,
    color: textColor.textOnPrimary,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 10,
  },
  headlineAccent: {
    fontStyle: 'italic',
    color: '#ffd28a',
  },
});

export const homeHeaderStyles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  topRow: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  /* Where the customer is — the area big, the city under it. */
  location: { flex: 1, paddingVertical: 2 },
  locationRow: { ...globalStyles.row, gap: 6 },
  pin: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: HOME_ACCENT.marigoldSoft,
  },
  pinOnPhoto: { backgroundColor: 'rgba(255,255,255,0.16)' },
  locationTitle: {
    flexShrink: 1,
    color: textColor.textPrimary,
    ...typography.h3,
  },
  locationSub: {
    color: textColor.textSecondary,
    ...typography.caption,
    marginTop: 1,
    marginLeft: 28,
  },
  /* Over the photograph: white, with a soft shadow so it reads on any picture. */
  onPhotoText: {
    color: textColor.textOnPrimary,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  onPhotoSub: {
    color: 'rgba(255,255,255,0.82)',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  actions: { ...globalStyles.row, gap: 10 },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: HOME_PAPER.card,
    borderWidth: 1,
    borderColor: HOME_PAPER.hairline,
  },
  /* Frosted glass on the photograph: a white wash and a bright hairline. */
  iconButtonOnPhoto: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderColor: 'rgba(255,255,255,0.32)',
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: HOME_ACCENT.sindoor,
    /* A soft frosted ring rather than a dark one — on the photo a black
       outline read as a hole around the count. */
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: textColor.textOnPrimary,
    ...typography.label,
  },
});

/**
 * Home's brief composer — the card lifted over the hero.
 *
 * One surface: a small progress head, a two-by-two of selector tiles, the
 * quick dates, the budget switch and the send button, divided by hairlines
 * rather than stacked as separate boxes.
 */
export const basicsStyles = StyleSheet.create({
  wrap: { paddingHorizontal: spacing.md, paddingTop: spacing.s12 },
  composerShadow: Platform.select({
    ios: {
      shadowColor: HOME_INK.night,
      shadowOpacity: 0.12,
      shadowRadius: 24,
      shadowOffset: { width: 0, height: 12 },
    },
    android: { elevation: 6 },
    default: {},
  }) as object,
  composerHead: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: 14,
    paddingBottom: 10,
  },
  composerEyebrow: { ...typography.overline, color: textColor.textSecondary },
  progress: { ...globalStyles.row, gap: 4 },
  progressDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: HOME_PAPER.hairline,
  },
  progressDotOn: { backgroundColor: HOME_ACCENT.marigold, width: 14 },
  progressText: {
    marginLeft: 4,
    color: textColor.textSecondary,
    ...typography.label,
  },

  /* The four selectors, two by two. */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
    paddingHorizontal: 12,
  },
  tileSlot: { width: '48.6%' },
  tile: {
    minHeight: 78,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 11,
    justifyContent: 'space-between',
    backgroundColor: HOME_PAPER.well,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tileAnswered: {
    backgroundColor: HOME_PAPER.card,
    borderColor: HOME_PAPER.hairline,
  },
  tileTop: { ...globalStyles.row, gap: 8 },
  tileIcon: {
    width: 28,
    height: 28,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  tileIconIdle: { backgroundColor: HOME_PAPER.card },
  tileLabel: { ...typography.overline, color: textColor.textSecondary },
  tileValue: {
    marginTop: 8,
    color: textColor.textPrimary,
    ...typography.h3,
  },
  tileValueEmpty: { color: textColor.textDisabled, ...fontWeights.medium },

  /* Quick dates, under the tiles. */
  quickRow: {
    ...globalStyles.row,
    gap: 10,
    paddingLeft: spacing.md,
    paddingTop: 14,
    paddingBottom: 12,
  },
  quickLabel: {
    color: textColor.textSecondary,
    ...typography.label,
  },
  quickScroll: { flex: 1 },
  quickChips: { gap: 6, paddingRight: spacing.md, alignItems: 'center' },
  /* The liquid selection behind the chips. */
  pill: {
    position: 'absolute',
    left: 0,
    top: 0,
    borderRadius: 999,
    backgroundColor: HOME_ACCENT.marigoldSoft,
    borderWidth: 1,
    borderColor: 'rgba(242,166,59,0.55)',
  },
  chip: {
    flexShrink: 0,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: HOME_PAPER.hairline,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  chipActive: { borderColor: 'transparent' },
  chipText: {
    color: textColor.textSecondary,
    ...typography.label,
  },
  chipTextActive: { color: textColor.textPrimary, ...fontWeights.bold },

  /* Budget: a section of the composer, not a box of its own. */
  budgetCard: { borderTopWidth: 1, borderTopColor: HOME_PAPER.hairline },
  budgetRow: {
    ...globalStyles.row,
    gap: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  budgetIcon: {
    width: 28,
    height: 28,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: HOME_ACCENT.marigoldSoft,
  },
  budgetText: { flex: 1 },
  budgetTitle: {
    color: textColor.textPrimary,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  budgetLink: {
    color: textColor.textSecondary,
    ...typography.buttonSmall,
    textDecorationLine: 'underline',
  },
  rangeRow: {
    ...globalStyles.row,
    gap: 12,
    marginHorizontal: 12,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: HOME_PAPER.well,
  },
  rangeRowPressed: { opacity: 0.85 },

  /* The send button and the line under it. */
  ctaWrap: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    paddingTop: 4,
  },
  cta: {
    ...globalStyles.row,
    justifyContent: 'center',
    gap: 10,
    height: 54,
    borderRadius: 999,
    /* Under the gradient, and the whole button where it cannot be drawn. */
    backgroundColor: HOME_ACCENT.sindoor,
    overflow: 'hidden',
  },
  /* Not-yet: the same warm sweep, softened — never a grey slab. */
  ctaIdle: { opacity: 0.55 },
  ctaPressed: { opacity: 0.9 },
  ctaText: {
    color: textColor.textOnPrimary,
    ...typography.button,
  },
  ctaArrow: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaNote: {
    marginTop: 8,
    textAlign: 'center',
    color: textColor.textSecondary,
    ...typography.buttonSmall,
  },

  errorText: {
    color: textColor.textError,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.xs,
    ...typography.caption,
  },
  successCard: {
    backgroundColor: HOME_PAPER.card,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: HOME_PAPER.hairline,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.sm,
  },
  successMark: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: HOME_ACCENT.jade,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: {
    ...typography.h2,
    color: textColor.textPrimary,
    textAlign: 'center',
  },
  successText: {
    color: textColor.textSecondary,
    textAlign: 'center',
    ...typography.bodySmall,
  },
  successEdit: {
    color: HOME_ACCENT.sindoor,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
});

export const bannerStyles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    backgroundColor: HERO_BACKGROUND_COLOR,
    borderRadius: 20,
    margin: spacing.md,
    overflow: 'hidden',
    position: 'relative',
  },
  decorCircle: {
    position: 'absolute',
    top: -40,
    right: -10,
    width: 130,
    height: 130,
    borderRadius: 999,
    backgroundColor: HERO_DECOR_CIRCLE_COLOR,
  },
  decorConfetti: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.25,
  },
  decorGarland: {
    position: 'absolute',
    top: -12,
    right: -46,
    width: 150,
    height: 130,
    opacity: 0.8,
  },
  content: { position: 'relative' },
  greeting: { color: colors.onPrimaryMuted },
  heading: { color: textColor.textOnPrimary, marginTop: spacing.xs },
  accent: { color: HERO_ACCENT_WARM_COLOR },
  subtitle: { color: colors.onPrimaryMuted, marginTop: spacing.sm },
  // Single tappable "search" trigger — a solid floating white card (matching
  // web's actual solid-white search bar) with a bold accent CTA, replacing
  // both the boxed field grid and the earlier washed-out glass pill.
  searchTrigger: {
    ...globalStyles.row,
    backgroundColor: colors.background,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ebebef',
    padding: spacing.sm,
    marginTop: spacing.lg,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  searchIconChip: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: HERO_FIELD_ICON_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchTextWrap: { flex: 1, marginLeft: spacing.sm },
  searchLabel: {
    color: textColor.textSecondary,
    textTransform: 'uppercase',
  },
  searchSummary: {
    color: textColor.textPrimary,
    marginTop: 2,
    ...fontWeights.bold,
  },
  searchArrowButton: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: HERO_ACCENT_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successCard: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    padding: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  successText: {
    color: textColor.textOnPrimary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  successEdit: {
    color: HERO_ACCENT_WARM_COLOR,
    marginTop: spacing.sm,
    textDecorationLine: 'underline',
  },
  formErrorText: {
    color: textColor.textError,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  // Bottom sheet — chip pickers for all four fields plus the submit button.
  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: spacing.lg,
    maxHeight: '82%',
  },
  sheetTitle: { color: textColor.textPrimary },
  sheetSubtitle: {
    color: textColor.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  chipGroup: { marginTop: spacing.md },
  chipGroupHeader: { ...globalStyles.row, marginBottom: spacing.sm },
  chipGroupIconChip: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: HERO_FIELD_ICON_BG,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
  },
  chipGroupLabel: { color: textColor.textPrimary, ...fontWeights.bold },
  // Wraps now that the sheet shows one field at a time - every option is
  // visible at once instead of hidden off the right edge of a scroller.
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
  },
  chipActive: {
    backgroundColor: CATEGORY_ICON_BADGE_COLOR,
    borderColor: CATEGORY_ICON_BADGE_COLOR,
  },
  chipText: { color: textColor.textPrimary },
  chipTextActive: { color: textColor.textOnPrimary, ...fontWeights.bold },
  getQuotesButton: { marginTop: spacing.lg },
});

// ---------------------------------------------------------------------------
// The white card that floats at the foot of the hero: one row per fact, then
// the action. Reference layout — icon chip on the left, a small uppercase
// label above a bold value, and a chevron on the right whose direction is the
// affordance (right leaves for the event, down opens a picker in place).
// ---------------------------------------------------------------------------
export const eventSummaryStyles = StyleSheet.create({
  // Sits on the navy hero, so the heading above the card is light.
  wrap: { marginTop: spacing.lg },
  label: {
    color: colors.onPrimaryMuted,
    ...fontWeights.bold,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },

  card: {
    backgroundColor: colors.background,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ebebef',
    padding: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  row: {
    ...globalStyles.row,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm + 2,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  // Nothing above the first row to divide it from.
  rowFirst: { borderTopWidth: 0 },
  iconChip: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: HERO_FIELD_ICON_BG,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  rowText: { flex: 1 },
  rowLabel: {
    color: textColor.textSecondary,
    ...fontWeights.bold,
    textTransform: 'uppercase',
  },
  rowValue: {
    color: textColor.textPrimary,
    marginTop: 1,
    ...typography.h3,
  },
  rowValueEmpty: { color: textColor.textSecondary, ...typography.bodyLarge },

  cta: {
    ...globalStyles.row,
    justifyContent: 'center',
    gap: spacing.xs,
    minHeight: 52,
    backgroundColor: HERO_ACCENT_COLOR,
    borderRadius: 16,
    marginTop: spacing.sm,
  },
  ctaBusy: { opacity: 0.75 },
  ctaText: { color: textColor.textOnPrimary, ...typography.button },

  // Neither a real event nor a draft to fall back on.
  emptyBody: {
    ...typography.body,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  emptyIconChip: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: HERO_FIELD_ICON_BG,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  emptyTitle: {
    color: textColor.textPrimary,
    ...typography.h2,
  },
  emptyText: {
    ...typography.body,
    color: textColor.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },

  // Loading — four grey bars in the geometry of the four real rows, so the
  // card does not resize when the feed arrives.
  skeletonChip: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.surface,
    marginRight: spacing.sm,
  },
  skeletonLabel: {
    width: 64,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.surface,
  },
  skeletonValue: {
    width: '62%',
    height: 13,
    borderRadius: 6,
    backgroundColor: colors.surface,
    marginTop: spacing.xs,
  },

  errorBody: { padding: spacing.lg, alignItems: 'center' },
  errorTitle: {
    color: textColor.textPrimary,
    ...fontWeights.bold,
    marginTop: spacing.sm,
  },
  errorText: {
    color: textColor.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  retryButton: {
    ...globalStyles.row,
    gap: spacing.xs,
    marginTop: spacing.md,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  retryText: { color: HERO_ACCENT_COLOR, ...fontWeights.bold },
});

// The trust strip under the card - "quotes in under a day", and so on.
export const heroTrustStyles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.md,
    rowGap: spacing.sm,
  },
  item: { ...globalStyles.row, marginRight: spacing.md, gap: spacing.xs },
  label: { color: colors.onPrimaryMuted },
});

// ---------------------------------------------------------------------------
// Home's "BOOKED" card. Single-column phone layout from the reference: a coral
// edge down the left, the progress ring in its wash disc, then the reference
// pill / title / sub-line / milestone chips, and a footer that puts the
// countdown and the action side by side.
// ---------------------------------------------------------------------------
/*
 * One card at full width; two or more in a swipeable row, each a little
 * narrower than the screen so the next one shows at the edge and the row
 * reads as a row rather than as a page that happens to end.
 */
export const BOOKED_CARD_WIDTH =
  Dimensions.get('window').width - spacing.md * 2 - 28;

const BOOKED_NODE = 28;

export const bookedEventStyles = StyleSheet.create({
  section: { marginTop: spacing.lg, paddingHorizontal: spacing.md },
  row: { marginTop: spacing.lg },
  rowContent: { paddingHorizontal: spacing.md, gap: 12 },
  card: {
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: BOOKED_CARD_PHOTO_BG,
    borderWidth: 1,
    borderColor: HOME_HAIRLINE,
    ...Platform.select({
      ios: {
        shadowColor: HOME_NAVY,
        shadowOpacity: 0.08,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
      },
      android: { elevation: 3 },
    }),
  },
  cardInRow: { width: BOOKED_CARD_WIDTH },

  /* The photo fills the head and dissolves into cream on the left, where the
     title and facts sit. */
  head: { padding: spacing.md, paddingBottom: spacing.lg, minHeight: 168 },
  photo: { position: 'absolute', top: 0, right: 0, bottom: 0, width: '72%' },
  photoImage: { width: '100%', height: '100%' },
  photoFade: { position: 'absolute', top: 0, left: 0 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: HOME_ACCENT_SOFT,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  statusText: {
    color: HERO_ACCENT_COLOR,
    ...typography.label,
  },
  ref: { color: textColor.textSecondary, ...typography.caption, flexShrink: 1 },
  topSpacer: { flex: 1 },
  more: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: textColor.textPrimary,
    ...typography.h1,
    marginTop: spacing.s12,
    maxWidth: '62%',
  },
  facts: { gap: 8, marginTop: spacing.sm, maxWidth: '56%' },
  fact: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  factText: { color: textColor.textPrimary, ...typography.caption, flex: 1 },

  /* The white panel over the photo's bottom edge. */
  body: {
    marginTop: -spacing.md,
    backgroundColor: colors.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: spacing.md,
    gap: spacing.md,
  },
  progressHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressTitle: { color: textColor.textPrimary, ...fontWeights.bold },
  progressCountRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  progressCount: { color: textColor.textPrimary },
  steps: { flexDirection: 'row' },
  step: { flex: 1, alignItems: 'center', gap: 4 },
  connector: {
    position: 'absolute',
    top: BOOKED_NODE / 2 - 0.75,
    left: '50%',
    right: '-50%',
    height: 1.5,
    backgroundColor: BOOKED_STEP_PENDING_COLOR,
  },
  connectorDone: { backgroundColor: BOOKED_STEP_DONE_COLOR },
  node: {
    width: BOOKED_NODE,
    height: BOOKED_NODE,
    borderRadius: BOOKED_NODE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#eef0f6',
  },
  nodeDone: { backgroundColor: BOOKED_STEP_DONE_COLOR },
  /* The step in progress wears a soft halo, so it reads as "now". */
  nodeNext: {
    backgroundColor: HERO_ACCENT_COLOR,
    borderWidth: 3,
    borderColor: HOME_ACCENT_SOFT,
  },
  stepLabel: {
    color: textColor.textPrimary,
    ...typography.label,
    textAlign: 'center',
  },
  stepLabelDone: { color: HOME_NAVY },
  stepLabelNext: { color: HERO_ACCENT_COLOR, ...fontWeights.bold },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s12,
    backgroundColor: '#fdf0ea',
    borderRadius: 14,
    padding: spacing.s12,
  },
  statusIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusTextCol: { flex: 1 },
  statusTitle: { color: textColor.textPrimary, ...fontWeights.bold },
  statusBody: { color: textColor.textSecondary, marginTop: 1 },

  // The compact footer: what is next, with a thin progress bar under it.
  nextRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.s12 },
  nextLabel: { color: textColor.textSecondary },
  countdown: { color: HERO_ACCENT_COLOR, ...fontWeights.semibold },
  bar: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(16, 24, 40, 0.08)',
    marginTop: spacing.s12,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: BOOKED_STEP_DONE_COLOR,
  },
  menuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(14,26,51,0.45)',
    justifyContent: 'flex-end',
    padding: spacing.md,
  },
  menu: {
    backgroundColor: colors.background,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: 54,
    paddingHorizontal: spacing.md,
  },
  menuItemDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: HOME_HAIRLINE,
  },
  menuText: { color: textColor.textPrimary, ...fontWeights.semibold },
  menuCancel: { color: textColor.textSecondary, ...fontWeights.semibold },
});

export const currentEventStyles = StyleSheet.create({
  section: { marginTop: spacing.lg, paddingHorizontal: spacing.md },
  card: { ...globalStyles.card, padding: spacing.md },
  titleRow: { ...globalStyles.row },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  title: { color: textColor.textPrimary, flexShrink: 1 },
  stageRow: { marginTop: spacing.sm },
  stagePill: {
    ...globalStyles.row,
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    gap: spacing.xs,
  },
  stageDot: { width: 6, height: 6, borderRadius: 3 },
  stageText: { ...fontWeights.bold },
  footerRow: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  daysToGoBadge: {
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  daysToGo: { color: textColor.textLink, ...fontWeights.bold },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surface,
    marginTop: spacing.md,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  progressLabel: { color: textColor.textSecondary },
});

// ---------------------------------------------------------------------------
// "Curated packages by budget". One full-width card per package: a gradient
// banner carrying the occasion art and the badge, then the details and a
// full-width action, as on web.
// ---------------------------------------------------------------------------
export const PACKAGE_BANNER_HEIGHT = 168;

/*
 * One card at a time, with the next one peeking in from the right so the row
 * reads as scrollable without needing a scrollbar. The snap interval below is
 * derived from these two, so they cannot drift apart.
 */
export const PACKAGE_CARD_WIDTH = Math.round(
  Dimensions.get('window').width * 0.84,
);
export const PACKAGE_CARD_SPACING = spacing.md;
export const PACKAGE_SNAP_INTERVAL = PACKAGE_CARD_WIDTH + PACKAGE_CARD_SPACING;

export const packagesStyles = StyleSheet.create({
  /** Sits over the banner's top-right, clear of the badge on the left. */
  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(14,26,51,0.35)',
  },
  section: { marginTop: spacing.lg },
  header: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.md,
  },
  list: { paddingHorizontal: spacing.md, paddingTop: spacing.md },
  headText: { flex: 1, paddingRight: spacing.sm },
  title: { color: textColor.textPrimary, ...typography.h2 },
  subtitle: { color: textColor.textSecondary, marginTop: spacing.xs },
  buildButton: { ...globalStyles.row, gap: 2, paddingTop: 2 },
  buildText: { color: HERO_ACCENT_COLOR, ...fontWeights.bold },

  card: {
    ...globalStyles.card,
    width: PACKAGE_CARD_WIDTH,
    marginRight: PACKAGE_CARD_SPACING,
    borderRadius: 20,
    overflow: 'hidden',
  },
  banner: {
    height: PACKAGE_BANNER_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerLayer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  bannerConfetti: { opacity: 0.35 },
  bannerArt: { width: 150, height: 120 },
  badge: {
    position: 'absolute',
    top: spacing.sm + 2,
    left: spacing.sm + 2,
    backgroundColor: colors.background,
    borderRadius: 999,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 5,
  },
  badgeText: {
    color: textColor.textPrimary,
    ...typography.overline,
  },

  body: { padding: spacing.md },
  titleRow: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  packageTitle: {
    color: textColor.textPrimary,
    ...typography.h3,
    flexShrink: 1,
  },
  guests: { color: colors.textMuted },
  budget: {
    color: HERO_ACCENT_COLOR,
    ...typography.h2,
    marginTop: spacing.xs,
  },

  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm + 2,
    gap: spacing.sm,
  },
  tag: {
    color: colors.textMuted,
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    overflow: 'hidden',
  },

  explore: {
    ...globalStyles.row,
    justifyContent: 'center',
    gap: spacing.xs,
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: HERO_ACCENT_COLOR,
    marginTop: spacing.md,
  },
  exploreText: { color: textColor.textOnPrimary, ...typography.h3 },
});

// ---------------------------------------------------------------------------
// "Top organizers near you" — one full-width card per organizer, as on web:
// avatar and tier badge, then the rating line, then the two actions.
// ---------------------------------------------------------------------------
export const topOrganizersStyles = StyleSheet.create({
  section: { marginTop: spacing.lg, paddingHorizontal: spacing.md },
  header: { ...globalStyles.row, justifyContent: 'space-between' },
  title: { color: textColor.textPrimary, ...typography.h2 },

  // Shown only when these organizers are not actually local — see `scope`.
  scopeNote: { ...globalStyles.row, gap: spacing.xs, marginTop: spacing.sm },
  scopeNoteText: { color: textColor.textSecondary, flex: 1 },

  card: {
    ...globalStyles.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  top: { ...globalStyles.row, gap: spacing.md },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: textColor.textOnPrimary, ...typography.h3 },
  idCol: { flex: 1 },
  name: { color: textColor.textPrimary, ...typography.h3 },
  tierBadge: {
    ...globalStyles.row,
    alignSelf: 'flex-start',
    gap: 4,
    borderRadius: 999,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginTop: spacing.xs,
  },
  tierBadgeText: { ...fontWeights.bold },

  ratingRow: {
    ...globalStyles.row,
    gap: 2,
    marginTop: spacing.md,
    flexWrap: 'wrap',
  },
  ratingValue: {
    color: textColor.textPrimary,
    ...fontWeights.bold,
    marginLeft: spacing.xs,
  },
  ratingMuted: { color: textColor.textSecondary, marginLeft: 3 },
  // Stands in for the rating line when nobody has reviewed this organizer yet.
  noRating: { color: colors.textMuted, marginTop: spacing.md },

  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  tag: {
    color: colors.textMuted,
    backgroundColor: colors.surface,
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    overflow: 'hidden',
  },

  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  actionButton: {
    ...globalStyles.row,
    flex: 1,
    minHeight: 46,
    justifyContent: 'center',
    borderRadius: 12,
  },
  viewButton: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  viewButtonText: {
    color: textColor.textPrimary,
    ...typography.button,
  },
  quoteButton: { backgroundColor: HERO_ACCENT_COLOR },
  quoteButtonText: { color: textColor.textOnPrimary, ...typography.button },
  quoteButtonBusy: { opacity: 0.7 },

  // Replaces the two actions once a request has been sent to this organizer.
  sentRow: { ...globalStyles.row, gap: spacing.xs, marginTop: spacing.md },
  sentText: { color: colors.success, ...fontWeights.bold },
  errorText: { color: textColor.textError, marginTop: spacing.sm },

  // No organizers at all — an empty list under a "near you" heading reads as a
  // broken screen, so the section becomes one honest prompt instead.
  emptyCard: {
    ...globalStyles.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginTop: spacing.md,
    alignItems: 'center',
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: HERO_FIELD_ICON_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    ...typography.h2,
    color: textColor.textPrimary,
    marginTop: spacing.sm,
  },
  emptyBody: {
    ...typography.body,
    color: textColor.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  emptyCta: {
    ...globalStyles.row,
    gap: spacing.xs,
    marginTop: spacing.md,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  emptyCtaText: { color: HERO_ACCENT_COLOR, ...fontWeights.bold },
});

// The "View Profile" sheet. Mobile has no organizer route of its own yet, so
// the profile opens over Home rather than the button leading nowhere.
export const organizerSheetStyles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    maxHeight: '86%',
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  head: { ...globalStyles.row, gap: spacing.md },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: textColor.textOnPrimary, ...typography.h3 },
  headText: { flex: 1 },
  name: { color: textColor.textPrimary, ...typography.h2 },
  meta: { color: textColor.textSecondary, marginTop: 2 },
  centered: { alignItems: 'center', paddingVertical: spacing.xl },
  errorText: {
    color: textColor.textError,
    textAlign: 'center',
    marginTop: spacing.sm,
  },

  factRow: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    paddingVertical: spacing.sm + 2,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  factLabel: { color: textColor.textSecondary },
  factValue: {
    color: textColor.textPrimary,
    ...fontWeights.bold,
    flexShrink: 1,
    textAlign: 'right',
  },
  facts: { marginTop: spacing.lg },

  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  tag: {
    color: colors.textMuted,
    backgroundColor: colors.surface,
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    overflow: 'hidden',
  },

  closeButton: {
    ...globalStyles.row,
    justifyContent: 'center',
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.lg,
  },
  closeText: { color: textColor.textPrimary, ...fontWeights.bold },
  /** Asking this organizer for a quote — the action moved off the list row. */
  quoteButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: HERO_ACCENT_COLOR,
    marginTop: spacing.lg,
  },
  quoteButtonBusy: { opacity: 0.6 },
  quoteText: { color: textColor.textOnPrimary, ...typography.h3 },
  requestedRow: {
    ...globalStyles.row,
    justifyContent: 'center',
    gap: spacing.xs,
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: '#e8f6ef',
    marginTop: spacing.lg,
  },
  requestedText: { color: HOME_GREEN, ...fontWeights.semibold },
  requestError: {
    color: textColor.textError,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});

export const howItWorksStyles = StyleSheet.create({
  section: { marginTop: spacing.lg, paddingHorizontal: spacing.md },
  title: { color: textColor.textPrimary },
  subtitle: { color: textColor.textSecondary, marginTop: spacing.xs },
  list: { marginTop: spacing.lg },
  // A connected timeline: an icon "node" per step, linked by a vertical
  // line, with the step content beside it — reads as a guided journey
  // rather than a stack of identical boxes.
  stepRow: { flexDirection: 'row' },
  timelineCol: { width: 56, alignItems: 'center' },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberBadge: {
    position: 'absolute',
    bottom: -4,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.background,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberBadgeText: { ...typography.label },
  connector: {
    width: 2,
    flex: 1,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  stepContent: { flex: 1, paddingLeft: spacing.md, paddingBottom: spacing.xl },
  cardTitle: { color: textColor.textPrimary, marginBottom: spacing.xs },
  cardDesc: { color: textColor.textSecondary },
});

export const planSmarterStyles = StyleSheet.create({
  section: { marginTop: spacing.lg, paddingHorizontal: spacing.md },
  title: { color: textColor.textPrimary },
  subtitle: { color: textColor.textSecondary, marginTop: spacing.xs },
  // A 2x2 grid of colorful tiles reads as a set of distinct tools at a
  // glance, rather than four identical bordered boxes stacked vertically.
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  card: {
    ...globalStyles.card,
    width: '48%',
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  cardTitle: { color: textColor.textPrimary, marginBottom: spacing.xs },
  cardDesc: { color: textColor.textSecondary },
});

// ---------------------------------------------------------------------------
// The redesigned home sections.
// ---------------------------------------------------------------------------

export const sectionStyles = StyleSheet.create({
  block: { marginTop: spacing.xl },
  /* A heading over cards that bring their own top margin. */
  headSpacing: { marginTop: spacing.lg },
  headRow: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  headLeft: { flexShrink: 1 },
  /* A short marigold rule above every title — the page's editorial mark. */
  rule: {
    width: 18,
    height: 2,
    borderRadius: 1,
    backgroundColor: HOME_ACCENT.marigold,
    marginBottom: 8,
  },
  /*
   * One heading style for every section on Home: the editorial serif, a step
   * larger than the cards' own titles so the page reads in chapters.
   */
  title: {
    ...sectionTitle,
    color: textColor.textPrimary,
    flexShrink: 1,
  },
  /** Kept for the review dump; headings carry no badge any more. */
  toneBadge: {
    width: 28,
    height: 28,
    borderRadius: 9,
    marginRight: 10,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  /** The trailing "See all": plain accent text, like the reference. */
  actionPill: {
    ...globalStyles.row,
    gap: 2,
  },
  action: {
    color: HOME_ACCENT.sindoor,
    ...sectionLink,
  },
  /** A label that is a fact, not a control ("3 live"). */
  actionStatic: { color: HOME_ACCENT.sindoor },
  /** The line under a section heading. */
  subtitle: {
    color: textColor.textSecondary,
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
    ...typography.bodySmall,
  },
});

export const seeAllStyles = StyleSheet.create({
  list: { paddingTop: spacing.sm, paddingBottom: spacing.xl, flexGrow: 1 },
  /* The events deck sits in from the edges like every other card. */
  deck: { paddingHorizontal: spacing.md },
  /* The deck already pads the sides; the count lines up with the cards. */
  countInDeck: { paddingHorizontal: 0, marginBottom: spacing.s12 },
  count: {
    color: textColor.textSecondary,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xs,
  },
  emptyTitle: {
    ...typography.h2,
    color: textColor.textPrimary,
    textAlign: 'center',
  },
  emptyBody: {
    ...typography.body,
    color: textColor.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  /* The carousel's card, given a row of its own. Its width comes from the
     horizontal list it was built for, so it is padded into the column rather
     than left floating at its carousel size. */
  offerRow: { paddingHorizontal: spacing.md, paddingBottom: spacing.sm },
});

/**
 * The compact row every event after the leading one uses.
 *
 * Light, not navy: a screen of navy cards is what made ten events unreadable,
 * and the contrast is what tells the customer which one Home thinks is urgent.
 */
/*
 * One live event, after the reference: a picture with its date on it, and
 * beside it what the event is, where it stands, and the one thing to do
 * about it.
 *
 * It used to be a line of text with a chevron — legible, but three of them
 * read as a settings menu rather than as three celebrations. The thumbnail is
 * the occasion's own illustration over its gradient (an event has no
 * photograph of its own), and the date rides on it as a chip, which is the
 * fact people scan a list of events for.
 */
export const eventRowStyles = StyleSheet.create({
  row: {
    ...globalStyles.row,
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: colors.background,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: HOME_HAIRLINE,
    padding: 12,
    marginHorizontal: spacing.md,
    marginTop: 10,
  },

  thumb: {
    width: 96,
    height: 112,
    borderRadius: 14,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  thumbLayer: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  thumbArt: { width: 84, height: 72, opacity: 0.92 },
  /* White, top-left, over the picture — the reference's one strong detail. */
  dateChip: {
    position: 'absolute',
    top: 8,
    left: 8,
    borderRadius: 10,
    backgroundColor: colors.background,
    paddingHorizontal: 8,
    paddingVertical: 5,
    alignItems: 'center',
  },
  dateMonth: {
    color: HERO_ACCENT_COLOR,
    ...typography.label,
  },
  dateDay: {
    color: textColor.textPrimary,
    ...typography.h3,
  },

  body: { flex: 1 },
  title: {
    color: textColor.textPrimary,
    ...typography.h3,
  },
  stageRow: { ...globalStyles.row, gap: 6, marginTop: 4 },
  stageDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: HOME_GREEN,
  },
  stageText: {
    color: textColor.textSecondary,
    ...typography.overline,
    flexShrink: 1,
  },
  /* The one fact worth its own weight — how many have replied, when it
     closes, or failing both, where it is. */
  fact: {
    color: textColor.textPrimary,
    ...typography.bodySmall,
    ...fontWeights.semibold,
    marginTop: 6,
  },

  actionRow: { ...globalStyles.row, gap: 8, marginTop: 10 },
  cta: {
    borderRadius: 999,
    backgroundColor: HERO_ACCENT_COLOR,
    paddingHorizontal: 16,
    paddingVertical: 9,
    flexShrink: 1,
  },
  ctaText: { color: textColor.textOnPrimary, ...typography.buttonSmall },
  /* A 34pt disc: the icon is what you see, the target is what you hit. */
  edit: {
    width: 34,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: HOME_HAIRLINE,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
});

/*
 * The current-event card: a light blush-to-lavender card where the colour is
 * carried by gradients — the title, the icon discs, the pills, the button —
 * rather than by a dark ground.
 */
const HERO_HAIRLINE = 'rgba(124,92,219,0.14)';

export const eventHeroStyles = StyleSheet.create({
  card: {
    backgroundColor: '#fff6f0',
    borderRadius: 20,
    margin: spacing.md,
    marginBottom: 0,
    padding: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(232,99,58,0.12)',
    ...Platform.select({
      ios: {
        shadowColor: '#c08aa0',
        shadowOpacity: 0.18,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      },
      android: { elevation: 3 },
    }),
  },
  /* Two soft glows for depth — decoration, not content. */
  glow: { position: 'absolute', borderRadius: 999 },
  glowOne: {
    top: -80,
    right: -60,
    width: 230,
    height: 230,
    backgroundColor: 'rgba(160,132,255,0.22)',
  },
  glowTwo: {
    bottom: -90,
    left: -70,
    width: 210,
    height: 210,
    backgroundColor: 'rgba(255,138,92,0.16)',
  },
  decorArt: {
    position: 'absolute',
    top: -22,
    right: -10,
    width: 120,
    height: 104,
    opacity: 0.75,
  },

  topRow: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  stagePill: {
    ...globalStyles.row,
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
    overflow: 'hidden',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  stageDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: '#ffffff',
  },
  stageText: {
    color: textColor.textOnPrimary,
    ...typography.overline,
    flexShrink: 1,
  },
  daysBadge: {
    ...globalStyles.row,
    alignItems: 'center',
    gap: 4,
    overflow: 'hidden',
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 999,
  },
  daysText: { color: textColor.textOnPrimary, ...typography.label },

  titleWrap: { marginTop: 10, paddingRight: 36 },
  title: {
    ...typography.h2,
  },
  factRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 14,
    rowGap: 6,
    marginTop: 8,
  },
  factChip: {
    ...globalStyles.row,
    alignItems: 'center',
    gap: 6,
    maxWidth: '100%',
  },
  factText: {
    color: textColor.textPrimary,
    ...typography.label,
    flexShrink: 1,
  },
  iconDisc: {
    width: 20,
    height: 20,
    borderRadius: 10,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reach: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    marginTop: 8,
  },

  /* Waiting on replies: the brief's journey, on a white panel. */
  panel: { marginTop: 14 },
  journey: { flexDirection: 'row' },
  journeyStep: { flex: 1, alignItems: 'center' },
  journeyMarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  journeyLine: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#ece7f8',
  },
  journeyLineOn: { backgroundColor: '#8fe0c4' },
  journeyLineSpacer: { flex: 1 },
  journeyMark: {
    width: 26,
    height: 26,
    borderRadius: 13,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  journeyMarkTodo: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#d9d1f1',
    backgroundColor: '#ffffff',
  },
  journeyLabel: {
    color: textColor.textDisabled,
    ...typography.label,
    textAlign: 'center',
    marginTop: 5,
    paddingHorizontal: 2,
  },
  journeyLabelOn: { color: textColor.textPrimary, ...fontWeights.semibold },
  panelFoot: { marginTop: 10, gap: 6 },
  panelLine: { ...globalStyles.row, alignItems: 'center', gap: 8 },
  panelLineText: {
    color: textColor.textSecondary,
    ...typography.caption,
    flex: 1,
  },
  panelLineStrong: { color: '#c2620f', ...fontWeights.bold },

  /* Any other stage with nothing to compare: how far along it is. */
  progressBlock: { marginTop: 12 },
  progressHead: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressCaption: { color: textColor.textSecondary, ...typography.label },
  progressPercent: { color: textColor.textPrimary, ...typography.label },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ece7f8',
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 4, overflow: 'hidden' },
  progressLabel: {
    color: textColor.textSecondary,
    ...typography.label,
    marginTop: 8,
  },

  /** "Closes in 4 days" — the one thing on this card with a clock on it. */
  closesPill: {
    ...globalStyles.row,
    alignSelf: 'flex-start',
    alignItems: 'center',
    gap: 5,
    overflow: 'hidden',
    marginTop: 8,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  closesText: { color: textColor.textOnPrimary, ...typography.label },

  /* One white card per reply; the cheapest gets a green edge and a tag. */
  quoteRow: {
    ...globalStyles.row,
    alignItems: 'center',
    gap: 10,
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: HERO_HAIRLINE,
  },
  quoteRowBest: {},
  quoteAvatar: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  quoteAvatarText: {
    color: textColor.textOnPrimary,
    ...typography.label,
  },
  quoteText: { flex: 1, minWidth: 0 },
  quoteNameRow: { ...globalStyles.row, alignItems: 'center', gap: 6 },
  quoteName: {
    color: textColor.textPrimary,
    ...typography.body,
    ...fontWeights.semibold,
    flexShrink: 1,
  },
  bestTag: {
    overflow: 'hidden',
    paddingVertical: 2,
    paddingHorizontal: 7,
    borderRadius: 6,
  },
  bestTagText: { color: textColor.textOnPrimary, ...typography.label },
  quoteMeta: {
    color: textColor.textSecondary,
    ...typography.caption,
    marginTop: 1,
  },
  quoteMoney: { alignItems: 'flex-end', flexShrink: 0 },
  quoteTotal: {
    color: textColor.textPrimary,
    ...typography.body,
    ...fontWeights.semibold,
  },
  /* Green on the cheapest, muted on the rest: the delta is information, not a
     warning, and colouring every row would say all of them are notable. */
  quoteDelta: {
    color: textColor.textSecondary,
    ...typography.caption,
    marginTop: 1,
  },
  quoteDeltaLowest: { color: HOME_GREEN, ...fontWeights.bold },

  /* The organizers still to answer, drawn as an empty seat rather than a row
     — there is nothing to compare yet, and it should not look like there is. */
  awaitingRow: {
    ...globalStyles.row,
    alignItems: 'center',
    gap: 10,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: HERO_HAIRLINE,
  },
  awaitingSlot: {
    width: 36,
    height: 36,
    borderRadius: 11,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#d9d1f1',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  awaitingText: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    flex: 1,
  },

  cta: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: HERO_ACCENT_COLOR,
    marginTop: 14,
  },
  ctaText: { color: textColor.textOnPrimary, ...typography.button },
  ctaArrow: { position: 'absolute', right: 16 },
  link: {
    ...globalStyles.row,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingTop: 10,
  },
  linkText: { color: '#7c5cdb', ...typography.buttonSmall },
});

/*
 * The offer card, after the reference: one wide card per screen, the figure
 * set large, the action beneath it, and an art block holding the right-hand
 * third.
 *
 * It was a row of narrow cards before that, and before that two solid slabs of
 * paint. Narrow meant the discount — the only reason anybody reads a coupon —
 * was set at the same size as its conditions. One card at a time gives the
 * number room and gives the customer one thing to decide about.
 */
const OFFER_CARD_WIDTH = Dimensions.get('window').width - spacing.md * 2;

/** The coupon ticket's stub width, and the notch bitten out at the tear. */
const OFFER_STUB_WIDTH = 112;
const OFFER_NOTCH = 18;

export const offersStyles = StyleSheet.create({
  list: { paddingHorizontal: spacing.md, paddingTop: 12, gap: 12 },
  /* A ticket: light panel, tear line, bright stub. */
  card: {
    width: OFFER_CARD_WIDTH,
    height: 176,
    flexDirection: 'row',
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ebebef',
  },
  panel: { flex: 1, overflow: 'hidden' },
  decor: { position: 'absolute', top: 0, left: 0 },
  panelBody: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  /* The code, as the reference's small spaced kicker. */
  code: { color: '#241b2f', ...typography.overline, letterSpacing: 2 },
  valueRow: {
    ...globalStyles.row,
    alignItems: 'baseline',
    gap: 6,
    marginTop: 2,
  },
  /* The figure, huge and pale, like the reference's first word. */
  value: {
    color: '#b8b3c4',
    ...typography.display,
    fontSize: 40,
    lineHeight: 46,
  },
  valueNote: { color: '#8d6bf0', ...typography.h3, flexShrink: 1 },
  title: { color: '#241b2f', ...typography.h2, marginTop: 2 },
  titleBig: { ...typography.h1, fontSize: 24, lineHeight: 30 },
  terms: { color: '#6b6275', ...typography.caption, marginTop: 4 },

  /* The tear line between panel and stub. */
  tear: {
    width: 2,
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 2,
  },
  dashes: {
    flex: 1,
    width: 0,
    borderLeftWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(36,27,47,0.18)',
    marginVertical: 4,
  },
  notch: {
    width: OFFER_NOTCH,
    height: OFFER_NOTCH,
    borderRadius: OFFER_NOTCH / 2,
    /* The page colour, so the notch reads as bitten out of the ticket. */
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ebebef',
  },
  notchTop: { marginTop: -OFFER_NOTCH / 2 },
  notchBottom: { marginBottom: -OFFER_NOTCH / 2 },

  stub: { width: OFFER_STUB_WIDTH, overflow: 'hidden' },
  /* "LIMITED OFFER" running up the stub's inner edge. */
  stubSide: {
    position: 'absolute',
    left: -62,
    top: 0,
    bottom: 0,
    width: 150,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '-90deg' }],
  },
  stubSideText: {
    color: 'rgba(255,255,255,0.85)',
    ...typography.label,
    letterSpacing: 2,
    ...fontWeights.bold,
  },
  stubBody: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: 26,
    paddingRight: spacing.s12,
    gap: 4,
  },
  stubLabel: {
    color: 'rgba(255,255,255,0.9)',
    ...typography.label,
    ...fontWeights.bold,
  },
  stubCode: { color: '#ffffff', ...typography.h3, ...fontWeights.bold },
  cta: {
    alignSelf: 'flex-start',
    marginTop: 6,
    paddingHorizontal: 12,
    height: 28,
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#ffffff',
  },
  ctaText: { color: '#241b2f', ...typography.label, ...fontWeights.bold },

  /* Which of them is on screen. Drawn only when there is more than one — a
     single dot under a single card says nothing. */
  dots: {
    ...globalStyles.row,
    alignSelf: 'center',
    gap: 6,
    marginTop: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: HOME_TRACK,
  },
  dotActive: { width: 18, backgroundColor: HERO_ACCENT_COLOR },
});

export const couponSheetStyles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(10,16,28,0.45)' },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: spacing.md,
    paddingTop: 10,
    paddingBottom: spacing.xl,
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#e0dbd7',
    marginBottom: 14,
  },
  head: { ...globalStyles.row, alignItems: 'flex-start', gap: 12 },
  headText: { flex: 1 },
  code: {
    color: HERO_ACCENT_COLOR,
    ...typography.label,
  },
  title: {
    color: textColor.textPrimary,
    ...typography.h2,
    marginTop: 4,
  },
  close: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: '#f2efed',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  description: {
    color: textColor.textSecondary,
    ...typography.body,
    marginTop: 10,
  },
  rows: { marginTop: 18, borderTopWidth: 1, borderTopColor: '#efe9e5' },
  row: {
    ...globalStyles.row,
    justifyContent: 'space-between',
    gap: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#efe9e5',
  },
  rowLabel: { color: textColor.textSecondary, ...typography.label },
  rowValue: {
    color: textColor.textPrimary,
    ...typography.body,
    ...fontWeights.semibold,
    flexShrink: 1,
    textAlign: 'right',
  },
  note: {
    ...globalStyles.row,
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 16,
  },
  noteText: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    flex: 1,
  },
});

/** The illustration inside an occasion tile. */
export const OCCASION_TILE_ART = 38;

/** Four across, two down — the most this section may ever be tall. */
export const OCCASION_COLUMNS = 4;
export const OCCASION_ROWS = 2;
export const OCCASIONS_PER_PAGE = OCCASION_COLUMNS * OCCASION_ROWS;

/*
 * A quarter of the usable width, in points rather than a percentage.
 *
 * The grid scrolls horizontally, and a percentage inside a horizontal scroll
 * view measures against the content — which is as wide as the content is —
 * so every tile would collapse. Four of these fill the screen exactly, which
 * is what makes eight items look like a static grid and the ninth the first
 * thing off the edge.
 */
const OCCASION_PAGE_WIDTH = Dimensions.get('window').width - spacing.md * 2;
const OCCASION_COLUMN_WIDTH = OCCASION_PAGE_WIDTH / OCCASION_COLUMNS;
/* In the single row: four and a bit across, so the fifth peeks in. */
const OCCASION_ROW_TILE_WIDTH = Math.floor(OCCASION_COLUMN_WIDTH * 0.92);
/** One tile plus the gap: the row snaps by this, so it always comes to rest
 * with a whole tile at the left edge — never one cut in half. */
export const OCCASION_ROW_STEP = OCCASION_ROW_TILE_WIDTH + spacing.xs;

export const occasionGridStyles = StyleSheet.create({
  /* Without flexGrow: 0 the scroll view claims the column's leftover height
     and stretches its tiles down the page. */
  scroll: { flexGrow: 0, marginTop: 16 },
  scrollContent: { paddingHorizontal: spacing.md },
  /* One row that scrolls: a fixed width per tile, a little of the next one
     showing at the edge so it reads as scrollable. */
  row: { paddingHorizontal: spacing.md, gap: spacing.xs },
  /*
   * One page is exactly the usable width, so four tiles fill a row and the
   * ninth starts the next page rather than dangling off the edge.
   */
  page: {
    width: OCCASION_PAGE_WIDTH,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing.md,
  },
  tile: { width: OCCASION_ROW_TILE_WIDTH, alignItems: 'center', gap: 8 },
  /* A rounded square of the occasion's own colour, lit from the top corner. */
  tileArt: {
    width: 66,
    height: 66,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    ...Platform.select({
      ios: {
        shadowColor: HOME_INK.night,
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
      },
      android: {},
    }),
  },
  tilePhoto: { width: '100%', height: '100%' },
  /* The soft light in the tile's top-left corner. */
  tileShine: {
    position: 'absolute',
    top: -18,
    left: -18,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  tileLabel: {
    color: textColor.textPrimary,
    textAlign: 'center',
    /* A quarter of a phone is about 85pt of text. "Housewarming" fits that at
       11.5 and breaks mid-word at 12.5. */
    ...typography.label,
    minHeight: 30,
    paddingHorizontal: 1,
  },
});

/*
 * The package card, after the reference: one photograph with a dark panel
 * across its foot.
 *
 * It used to be a picture with a white body under it, and the body kept
 * growing — title, organizer, rating, price, "booked this month" — until the
 * card was a list with a header image. The panel takes the three things a
 * customer picks a package on (what it is, who runs it, what it starts at)
 * and the one thing they can do about it, and lets the photograph have the
 * rest of the card.
 */
/*
 * Curated packages: tall photo cards. The picture fills the card, a dark wash
 * rises from the foot, and everything written sits on it in white.
 */
/*
 * The front card's share of the screen in the stacked packages carousel. The
 * rest is where the neighbours peek out on either side.
 */
export const PACKAGE_STACK_RATIO = 0.66;

/*
 * Curated packages: poster cards in a stacked carousel. The picture fills the
 * card, a dark wash rises from the foot, and everything written sits on it.
 */
export const packageCardStyles = StyleSheet.create({
  stackList: { paddingTop: 14, paddingBottom: 8 },
  card: {
    borderRadius: 22,
    backgroundColor: HOME_NAVY_DEEP,
    ...Platform.select({
      ios: {
        shadowColor: '#0b0f24',
        shadowOpacity: 0.12,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 5 },
      },
      android: { elevation: 3 },
    }),
    borderWidth: 1,
    borderColor: '#ebebef',
  },
  pressArea: { flex: 1 },
  press: { flex: 1, borderRadius: 22, overflow: 'hidden' },
  fill: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  art: {
    position: 'absolute',
    top: 32,
    alignSelf: 'center',
    width: 136,
    height: 112,
    opacity: 0.95,
  },
  /* Frosted, the way a pill on a poster is. */
  badge: {
    position: 'absolute',
    top: 14,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: 12,
    backgroundColor: 'rgba(20,22,40,0.45)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    paddingLeft: 5,
    paddingRight: 11,
    paddingVertical: 5,
    maxWidth: '80%',
  },
  badgeIcon: {
    width: 20,
    height: 20,
    borderRadius: 7,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: textColor.textOnPrimary,
    ...typography.label,
  },
  content: { flex: 1, justifyContent: 'flex-end', padding: 12, gap: 4 },
  title: { color: textColor.textOnPrimary, ...typography.h3 },
  subtitle: { color: 'rgba(255,255,255,0.75)', ...typography.caption },
  meta: {
    color: 'rgba(255,255,255,0.7)',
    ...typography.caption,
    marginTop: 1,
  },
  priceLine: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
    marginTop: 2,
  },
  priceCaption: {
    color: 'rgba(255,255,255,0.7)',
    ...typography.caption,
  },
  price: {
    color: textColor.textOnPrimary,
    ...typography.h3,
    flexShrink: 1,
  },
  listPrice: {
    color: 'rgba(255,255,255,0.55)',
    ...typography.caption,
    textDecorationLine: 'line-through',
  },
  /* "View Package": a wide frosted button, leaving room on its right for the
     square heart that sits beside it. */
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 38,
    marginTop: 8,
    marginRight: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  ctaText: {
    color: textColor.textOnPrimary,
    ...typography.buttonSmall,
  },
  heart: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

/*
 * The organizer row, after the reference: a tile on the left, and on the
 * right a quiet line, the name, and the two facts that decide anything —
 * how busy they are and what they start at.
 *
 * The old row put the rating, the tier, the bookings, the starting price and
 * the reply time on one card in five sizes, and the name — the thing a
 * customer is actually reading — was set at the same weight as the rest of it.
 */
const ORGANIZER_CARD_WIDTH = 200;
const ORGANIZER_LOGO = 42;
/** The gradient ring around the logo, and the gap it leaves inside. */
const ORGANIZER_RING = ORGANIZER_LOGO + 6;

export const organizerRowStyles = StyleSheet.create({
  rowContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.s12,
    paddingBottom: spacing.sm,
    gap: spacing.s12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.s12,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.s12,
  },
  card: {
    width: ORGANIZER_CARD_WIDTH,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#ebebef',
    backgroundColor: colors.background,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: HOME_INK.night,
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 5 },
      },
      android: { elevation: 3 },
    }),
  },
  cardInGrid: { width: '48.5%' },
  /* In the grid the touch area takes the column; the card fills it. */
  cardFill: { width: '100%' },
  cover: { height: 124 },
  coverImage: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverShade: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  tier: { position: 'absolute', top: 10, left: 10 },
  /* Frosted, so it reads on a light photo and a dark one. */
  heart: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(11,15,36,0.32)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  /* The ring straddles the photo's bottom edge. */
  logoRing: {
    position: 'absolute',
    left: spacing.s12,
    bottom: -ORGANIZER_RING / 2,
    width: ORGANIZER_RING,
    height: ORGANIZER_RING,
    borderRadius: ORGANIZER_RING / 2,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: ORGANIZER_LOGO,
    height: ORGANIZER_LOGO,
    borderRadius: ORGANIZER_LOGO / 2,
    borderWidth: 2,
    borderColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logoImage: { width: '100%', height: '100%' },
  logoText: {
    color: textColor.textOnPrimary,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  body: {
    paddingHorizontal: spacing.s12,
    paddingTop: ORGANIZER_RING / 2 + 8,
    paddingBottom: spacing.s12,
    gap: 7,
  },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  name: {
    color: textColor.textPrimary,
    ...typography.h3,
    flexShrink: 1,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#fff6e0',
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  rating: {
    color: '#9a6a08',
    ...typography.label,
  },
  reviews: { color: textColor.textSecondary, ...typography.caption },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  location: {
    color: textColor.textSecondary,
    ...typography.caption,
    flexShrink: 1,
  },
  ratingLine: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tagRow: { flexDirection: 'row', gap: 5, overflow: 'hidden' },
  tag: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
    flexShrink: 1,
  },
  tagText: { ...typography.label },
  emptyText: {
    ...typography.body,
    color: textColor.textSecondary,
    paddingHorizontal: spacing.md,
    marginTop: 12,
  },
});

export const trustStripStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: spacing.md,
    marginTop: spacing.xl,
  },
  card: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: HOME_PAPER.hairline,
    backgroundColor: HOME_PAPER.card,
    padding: 12,
  },
  icon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: HOME_ACCENT.jadeSoft,
  },
  label: {
    color: textColor.textPrimary,
    ...typography.label,
    marginTop: 10,
  },
});

/** The navy the "other events" banner's photo dissolves into. */
export const OTHER_EVENT_CARD_BG = '#141c33';
/** Side margin of the banner, matching every Home section's heading. */
export const OTHER_EVENT_GUTTER = spacing.md;

/*
 * "Your other events" — a dark banner per event: the occasion's photo on the
 * right fading into navy, stage + bold title + facts in white on the left,
 * a round white arrow in the corner.
 */
export const otherEventCardStyles = StyleSheet.create({
  listContent: {
    paddingHorizontal: OTHER_EVENT_GUTTER,
    paddingTop: spacing.s12,
  },
  separator: { width: OTHER_EVENT_GUTTER / 2 },
  card: {
    height: 168,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: OTHER_EVENT_CARD_BG,
  },
  photo: { position: 'absolute', top: 0, right: 0, bottom: 0, width: '68%' },
  photoImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  /* Over the left 75%: solid navy at the edge, clear by the photo's middle. */
  fadeAcross: { right: '25%' },
  content: {
    flex: 1,
    padding: spacing.md,
    paddingRight: spacing.xl + spacing.lg,
    justifyContent: 'space-between',
  },
  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    maxWidth: '80%',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    gap: 6,
    height: 26,
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  pillDot: { width: 7, height: 7, borderRadius: 4 },
  pillText: { color: '#ffffff', ...typography.label, ...fontWeights.semibold },
  countdownText: {
    color: 'rgba(255,255,255,0.8)',
    ...typography.label,
    ...fontWeights.semibold,
  },
  textBlock: { gap: 4, maxWidth: '72%' },
  title: { color: '#ffffff', ...typography.h2 },
  facts: { color: 'rgba(255,255,255,0.78)', ...typography.bodySmall },
  arrow: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  progressTrack: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  progressFill: {
    height: 3,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
  edit: {
    position: 'absolute',
    top: spacing.s12,
    right: spacing.s12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: spacing.s12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(26,46,90,0.18)',
  },
  dotActive: { width: 18, backgroundColor: HOME_NAVY },
});
