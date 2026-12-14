import { Platform, StyleSheet } from 'react-native';
import {
  colors,
  spacing,
  fontWeights,
  textColor,
  typography,
  inputTypography,
  sectionLink,
  sectionTitle,
} from '../../theme';
import {
  PE_ACCENT,
  PE_ACCENT_SOFT,
  PE_BORDER,
  PE_GREEN,
  PE_GREEN_SOFT,
  PE_LIVE,
  PE_NAVY,
} from './styles';

/*
 * The public-events screens, as designed: a cool off-white page, white cards
 * with a soft shadow, coral for every action and navy for every word.
 */
export const PE_CANVAS = '#ffffff';
export const PE_MUTED = '#6b7385';
export const PE_PURPLE = '#6d4df2';

const shadow = Platform.select({
  ios: {
    shadowColor: PE_NAVY,
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  android: { elevation: 2 },
});

/** Pieces every screen shares. */
export const ui = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PE_CANVAS },
  centre: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  content: { padding: spacing.md, paddingBottom: spacing.xl, gap: spacing.md },
  card: {
    backgroundColor: colors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ebebef',
    padding: spacing.md,
    ...shadow,
  },
  cardTitle: {
    color: textColor.textPrimary,
    ...typography.body,
    ...fontWeights.semibold,
    marginBottom: spacing.s12,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  line: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  lineText: {
    color: textColor.textSecondary,
    ...typography.caption,
    flexShrink: 1,
  },
  muted: { color: textColor.textSecondary },
  error: { color: PE_LIVE, textAlign: 'center', marginTop: spacing.sm },
  retry: { paddingHorizontal: 24, marginTop: 16 },
  flex: { flex: 1 },
  fill: { position: 'absolute', top: 0, left: 0 },
  centerText: { textAlign: 'center' },
  sectionTitle: { ...sectionTitle, marginTop: 8, marginBottom: 0 },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: PE_BORDER,
    marginVertical: spacing.s12,
  },

  pill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  pillText: { ...typography.label },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: PE_LIVE,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#ffffff' },
  livePillText: { color: textColor.textOnPrimary, ...typography.label },

  primary: {
    height: 50,
    borderRadius: 14,
    backgroundColor: PE_ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  primaryOff: { opacity: 0.5 },
  primaryText: { color: textColor.textOnPrimary, ...typography.h3 },
  outline: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: PE_ACCENT,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  outlineText: {
    color: PE_ACCENT,
    ...typography.body,
    ...fontWeights.semibold,
  },

  bar: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.s12,
    backgroundColor: colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: PE_BORDER,
    gap: spacing.sm,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(14,26,51,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* The small event summary on selection and checkout. */
  mini: { flexDirection: 'row', gap: spacing.s12, alignItems: 'center' },
  miniThumb: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#e9edf5',
  },
  miniText: { flex: 1, gap: 4 },
  miniTitle: {
    color: textColor.textPrimary,
    ...typography.h3,
  },

  /* Option sheet */
  sheetOverlay: {
    flex: 1,
    backgroundColor: 'rgba(14,26,51,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#e3e6ee',
    marginBottom: spacing.md,
  },
  sheetTitle: {
    color: textColor.textPrimary,
    ...fontWeights.bold,
    marginBottom: spacing.xs,
  },
});

/** 1 — the list. */
export const listUi = StyleSheet.create({
  /* ---- Header: the shared AppHeader, then the search row ---- */
  header: {},
  ticketsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 999,
    backgroundColor: PE_ACCENT_SOFT,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  ticketsButtonText: { color: PE_ACCENT, ...typography.buttonSmall },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    marginTop: spacing.xs,
  },
  searchField: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ebebef',
    paddingHorizontal: 12,
    backgroundColor: colors.background,
    ...shadow,
  },
  searchInput: {
    flex: 1,
    color: textColor.textPrimary,
    ...inputTypography.body,
    padding: 0,
  },
  filterButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ebebef',
    backgroundColor: colors.background,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  filterButtonOn: {},
  /* Inside the corner: the button clips to its rounded edge. */
  filterBadge: {
    position: 'absolute',
    top: 3,
    right: 3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: PE_NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.background,
  },
  filterBadgeText: { color: textColor.textOnPrimary, ...typography.label },

  /* ---- Applied filters and categories ---- */
  applied: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.s12,
  },
  appliedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 30,
    paddingLeft: 10,
    paddingRight: 8,
    borderRadius: 999,
    backgroundColor: PE_ACCENT_SOFT,
  },
  appliedText: { color: PE_ACCENT, ...typography.label },
  chips: {
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.s12,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 36,
    paddingHorizontal: 13,
    borderRadius: 999,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: '#e6eaf2',
    overflow: 'hidden',
  },
  chipOn: { borderColor: 'transparent' },
  chipText: { color: textColor.textPrimary, ...typography.label },
  chipTextOn: { color: textColor.textOnPrimary, ...fontWeights.bold },

  /* ---- Poster cards ---- */
  list: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.background,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#ebebef',
    overflow: 'hidden',
    ...shadow,
  },
  poster: { height: 210, backgroundColor: '#1b1438' },
  posterImage: { width: '100%', height: '100%' },
  posterShade: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  categoryPill: {
    position: 'absolute',
    top: 12,
    left: 12,
    borderRadius: 999,
    overflow: 'hidden',
    paddingHorizontal: 11,
    paddingVertical: 5,
    maxWidth: '60%',
  },
  categoryPillText: { color: textColor.textOnPrimary, ...typography.label },
  dateBlock: {
    position: 'absolute',
    top: 12,
    right: 12,
    minWidth: 50,
    alignItems: 'center',
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 8,
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  dateDay: { color: textColor.textPrimary, ...typography.h2 },
  dateMonth: { color: PE_ACCENT, ...typography.label },
  livePill: { position: 'absolute', top: 76, right: 12 },
  posterText: { position: 'absolute', left: 14, right: 14, bottom: 12, gap: 4 },
  title: { color: textColor.textOnPrimary, ...typography.h3 },
  posterLine: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  posterLineText: {
    color: 'rgba(255,255,255,0.88)',
    ...typography.caption,
    flexShrink: 1,
  },
  strip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  priceBlock: { flexShrink: 1 },
  priceFrom: { color: textColor.textSecondary, ...typography.caption },
  price: { color: textColor.textPrimary, ...typography.h3 },
  notePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexShrink: 1,
    borderRadius: 999,
    backgroundColor: '#f1f3f7',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  notePillSold: { backgroundColor: '#fdecec' },
  noteText: {
    color: textColor.textPrimary,
    ...typography.label,
    flexShrink: 1,
  },
  noteTextSold: { color: '#d93b3b' },
  book: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    overflow: 'hidden',
    paddingLeft: 14,
    paddingRight: 10,
    paddingVertical: 9,
  },
  bookText: { color: textColor.textOnPrimary, ...typography.label },
  empty: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.s12,
  },
  /* The page when nothing is on sale at all: the message, centred. */
  listCentered: { flexGrow: 1 },
  emptyCentered: { flex: 1, justifyContent: 'center', paddingBottom: 120 },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 24,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { color: textColor.textPrimary, ...typography.h2 },
  emptyBody: {
    color: textColor.textSecondary,
    ...typography.body,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
});

/** 5 — checkout. */
export const checkoutUi = StyleSheet.create({
  /* "Total Amount" and its figure, across the foot. */
  sumRow: { flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { color: textColor.textPrimary, ...typography.h3 },
  totalValue: { color: PE_ACCENT, ...typography.h3 },
  kv: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.s12,
    marginTop: 10,
  },
  key: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    flexShrink: 1,
  },
  value: {
    color: textColor.textPrimary,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  customer: { flexDirection: 'row', alignItems: 'center', gap: spacing.s12 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: PE_ACCENT_SOFT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: PE_ACCENT, ...fontWeights.bold },
  customerName: {
    color: textColor.textPrimary,
    ...typography.body,
    ...fontWeights.semibold,
    marginBottom: 2,
  },
  method: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e6eaf2',
    padding: spacing.s12,
  },
  methodIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodText: { flex: 1 },
  methodTitle: {
    color: textColor.textPrimary,
    ...typography.bodySmall,
    ...fontWeights.semibold,
    marginBottom: 2,
  },
});

/** 6 — booking success. */
export const successUi = StyleSheet.create({
  content: { padding: spacing.md, paddingBottom: spacing.xl, gap: spacing.md },
  tick: {
    alignSelf: 'center',
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: PE_GREEN,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 8,
    borderColor: PE_GREEN_SOFT,
    marginTop: spacing.lg,
  },
  heading: {
    color: textColor.textPrimary,
    ...typography.h1,
    textAlign: 'center',
  },
  sub: {
    color: textColor.textSecondary,
    textAlign: 'center',
    marginTop: -spacing.sm,
  },
  cover: {
    height: 150,
    borderRadius: 12,
    backgroundColor: '#e9edf5',
    marginBottom: spacing.s12,
  },
  title: { color: textColor.textPrimary, ...typography.h3, marginBottom: 4 },
  actions: { gap: spacing.s12 },
});

/** The colour of each ticket state's pill. */
export const TICKET_STATE_TINT: Record<string, { bg: string; fg: string }> = {
  upcoming: { bg: '#e8efff', fg: '#3b6fd8' },
  checked_in: { bg: PE_GREEN_SOFT, fg: PE_GREEN },
  completed: { bg: '#eef0f4', fg: PE_MUTED },
  cancelled: { bg: '#fdecec', fg: PE_LIVE },
};

/** 9 — memories. */
export const memoriesUi = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.s12,
  },
  tab: {
    height: 34,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: '#e6eaf2',
    justifyContent: 'center',
  },
  tabOn: { backgroundColor: PE_PURPLE, borderColor: PE_PURPLE },
  tabText: { color: textColor.textPrimary, ...typography.label },
  tabTextOn: { color: '#ffffff' },
  grid: { paddingHorizontal: spacing.md, paddingBottom: spacing.xl },
  gridRow: { gap: spacing.sm, marginBottom: spacing.sm },
  tile: {
    flex: 1,
    maxWidth: '49%',
    aspectRatio: 1,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#e3e6ee',
  },
  tileImage: { width: '100%', height: '100%' },
  play: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -18,
    marginLeft: -18,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoTile: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3a1d6e',
  },
  pending: {
    position: 'absolute',
    left: 6,
    bottom: 6,
    backgroundColor: 'rgba(14,26,51,0.75)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  pendingText: { color: textColor.textOnPrimary, ...typography.label },
  add: {
    height: 50,
    borderRadius: 14,
    backgroundColor: PE_PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  viewer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.92)',
    justifyContent: 'center',
  },
  viewerImage: { width: '100%', height: '80%' },
  viewerClose: { position: 'absolute', right: spacing.md },
});

/** 10 — the live stream. */
export const liveUi = StyleSheet.create({
  player: {
    height: 220,
    backgroundColor: '#000000',
    borderRadius: 18,
    overflow: 'hidden',
  },
  poster: { width: '100%', height: '100%' },
  posterShade: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  livePill: { position: 'absolute', top: 12, left: 12 },
  bigPlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -30,
    marginLeft: -30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: textColor.textPrimary, ...typography.h3 },
  access: {
    backgroundColor: '#f4f1ff',
    borderRadius: 16,
    padding: spacing.md,
    gap: spacing.s12,
  },
  accessHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.s12 },
  accessIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accessTitle: {
    color: textColor.textPrimary,
    ...typography.body,
    ...fontWeights.semibold,
  },
  ok: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.background,
    borderRadius: 10,
    padding: spacing.sm,
  },
  okText: { color: PE_GREEN, ...typography.label, flex: 1 },
  watch: {
    height: 48,
    borderRadius: 14,
    backgroundColor: PE_PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
});

/** The list's filter sheet. */
export const filterUi = StyleSheet.create({
  sheet: { maxHeight: '82%' },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  title: { color: textColor.textPrimary, ...typography.h3 },
  scroll: { flexGrow: 0 },
  label: {
    color: textColor.textSecondary,
    ...typography.label,
    marginTop: spacing.sm,
    marginBottom: spacing.s12,
  },
  labelGap: { marginTop: spacing.lg },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#e1e5ee',
    backgroundColor: colors.background,
  },
  chipOn: { backgroundColor: PE_ACCENT, borderColor: PE_ACCENT },
  chipText: { color: textColor.textPrimary, ...typography.label },
  chipTextOn: { color: '#ffffff' },
  hint: {
    color: textColor.textSecondary,
    ...typography.caption,
    marginTop: spacing.sm,
  },
  citySearch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 40,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: spacing.s12,
    backgroundColor: '#f3f5f9',
  },
  citySearchInput: {
    flex: 1,
    color: textColor.textPrimary,
    ...inputTypography.body,
    padding: 0,
  },
  actions: { flexDirection: 'row', gap: spacing.s12, marginTop: spacing.lg },
  action: { flex: 1 },
});

/* ---------------------------------------------------------------------------
 * Events near you — the teaser on Home.
 *
 * Two to a row rather than the full-width rows the Discover tab uses: this is
 * a glance on the way past, not a screen somebody came to read, and four
 * events in two rows cost Home half of what four stacked ones would.
 * ------------------------------------------------------------------------- */
/** The Home "Events near you" row: a wide card, and the gap after it. */
export const HOME_EVENT_CARD_WIDTH = 260;
export const HOME_EVENT_GAP = 12;

export const homeUi = StyleSheet.create({
  /* The swipeable row. Vertical padding leaves room for the cards' shadow,
     which a horizontal ScrollView would otherwise clip. */
  row: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.s12,
    paddingBottom: spacing.sm,
    gap: HOME_EVENT_GAP,
  },
  card: {
    width: HOME_EVENT_CARD_WIDTH,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#ebebef',
    backgroundColor: colors.background,
    overflow: 'hidden',
    ...shadow,
  },
  cover: { width: '100%', aspectRatio: 16 / 10, backgroundColor: '#eef0f6' },
  /* The wishlist heart, bottom-right of the cover on a soft dark disc. */
  heart: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  coverTop: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 6,
  },
  dateChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  dateChipText: { color: textColor.textPrimary, ...typography.label },

  /* Fills whatever height the row settled on, which is what gives the price
     row below something to be pushed to the bottom of. */
  body: { flex: 1, padding: spacing.s12, gap: 4 },
  title: {
    color: textColor.textPrimary,
    ...typography.h3,
  },
  kind: {
    color: textColor.textSecondary,
    ...typography.caption,
    flexShrink: 1,
  },
  /*
   * On the floor of the card, not under the last line of text.
   *
   * `auto` eats the slack: a one-line title leaves more of it and the price
   * still lands level with the card beside it. Pinned to the content instead,
   * the two prices in a row sat at different heights and the pair read as
   * misaligned.
   */
  foot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginTop: 'auto',
    paddingTop: 8,
  },
  /* A date or venue line: a small tinted disc with the icon, then the text. */
  metaLine: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  metaIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pricePill: {
    flexShrink: 1,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  priceFrom: { color: textColor.textSecondary, ...typography.label },
  priceAmount: { ...typography.bodySmall, ...fontWeights.semibold },
  view: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    borderRadius: 999,
    overflow: 'hidden',
    paddingLeft: 10,
    paddingRight: 6,
    paddingVertical: 5,
    flexShrink: 0,
  },
  viewText: { color: textColor.textOnPrimary, ...typography.label },

  note: {
    color: textColor.textSecondary,
    ...typography.caption,
    paddingHorizontal: spacing.md,
    marginTop: 10,
  },
});

/** 7 — My Tickets, drawn as tickets: a stub torn along a perforation. */
const MT_CANVAS = '#ffffff';
const NOTCH = 22;

export const myTicketsUi = StyleSheet.create({
  screen: { flex: 1, backgroundColor: MT_CANVAS },

  header: { paddingBottom: spacing.sm },
  tabs: {
    flexDirection: 'row',
    marginTop: spacing.sm,
    marginHorizontal: spacing.md,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ebebef',
    padding: 4,
    gap: 4,
    ...shadow,
  },
  tab: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  tabText: { color: textColor.textSecondary, ...typography.label },
  tabTextOn: { color: '#ffffff' },
  tabCount: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    backgroundColor: '#eef0f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabCountOn: { backgroundColor: 'rgba(255,255,255,0.28)' },
  tabCountText: { color: textColor.textSecondary, ...typography.label },
  tabCountTextOn: { color: '#ffffff' },

  list: { padding: spacing.md, gap: spacing.md },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ebebef',
    overflow: 'hidden',
    ...shadow,
  },
  cardFaded: { opacity: 0.72 },
  cover: { height: 132, backgroundColor: '#1b1438' },
  coverImage: { width: '100%', height: '100%' },
  coverShade: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  countdown: {
    position: 'absolute',
    left: 12,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(11,15,36,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  countdownText: { color: textColor.textOnPrimary, ...typography.label },
  body: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 10, gap: 6 },
  title: { color: textColor.textPrimary, ...typography.h3 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  lineIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lineIconDate: { backgroundColor: '#fff0e8' },
  lineIconPlace: { backgroundColor: '#f1ecff' },
  lineText: {
    color: textColor.textSecondary,
    ...typography.caption,
    flexShrink: 1,
  },

  /* The perforation: half-circles cut from each edge in the page's colour,
     and a dashed line between them. */
  tear: { height: NOTCH, flexDirection: 'row', alignItems: 'center' },
  notch: {
    width: NOTCH,
    height: NOTCH,
    borderRadius: NOTCH / 2,
    backgroundColor: MT_CANVAS,
  },
  notchLeft: { marginLeft: -NOTCH / 2 },
  notchRight: { marginRight: -NOTCH / 2 },
  dashes: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    overflow: 'hidden',
  },
  dash: { width: 6, height: 1.5, borderRadius: 1, backgroundColor: '#dfe3ea' },

  stub: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: 14,
    paddingTop: 6,
    paddingBottom: 14,
  },
  stubLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  typePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  typeText: { color: textColor.textOnPrimary, ...typography.label },
  statePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  stateDot: { width: 6, height: 6, borderRadius: 3 },
  stateText: { ...typography.label },
  qr: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 12,
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  qrText: { color: textColor.textOnPrimary, ...typography.label },

  empty: {
    alignItems: 'center',
    paddingTop: spacing.xl * 1.5,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  emptyIcon: {
    width: 68,
    height: 68,
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  emptyTitle: { color: textColor.textPrimary, ...typography.h2 },
  emptyBody: {
    color: textColor.textSecondary,
    ...typography.body,
    textAlign: 'center',
  },
  emptyCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    overflow: 'hidden',
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginTop: spacing.sm,
  },
  emptyCtaText: { color: textColor.textOnPrimary, ...typography.buttonSmall },
});

/* The featured banner at the top of Home's events (sections/FeaturedEvents). */
export const FEATURED_HEIGHT = 220;
export const featuredUi = StyleSheet.create({
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.s12,
  },
  headTitle: { color: textColor.textPrimary, ...sectionTitle },
  headLink: { color: textColor.textSecondary, ...sectionLink },
  row: { paddingHorizontal: spacing.md, gap: spacing.s12 },
  /* The reference's card: a dark photo edge to edge, a hairline of light
     round it, the words on the left. */
  card: {
    height: FEATURED_HEIGHT,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: '#120c34',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  cover: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  body: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: '#f5b544',
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  title: {
    color: '#ffffff',
    ...typography.h2,
    marginTop: spacing.xs,
    maxWidth: '62%',
  },
  tagline: {
    color: 'rgba(255,255,255,0.75)',
    ...typography.bodySmall,
    marginTop: spacing.xs,
    maxWidth: '58%',
  },
  explore: {
    alignSelf: 'flex-start',
    height: 38,
    paddingHorizontal: spacing.lg,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  exploreText: {
    color: '#120c34',
    ...typography.buttonSmall,
    ...fontWeights.semibold,
  },
  dots: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md + 4,
    flexDirection: 'row',
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  dotActive: { width: 16, backgroundColor: '#ffffff' },
});

/* The "Live Stream" row on Home (sections/LiveStreams). */
export const LIVE_CARD_WIDTH = 158;
export const LIVE_CARD_HEIGHT = 218;
export const liveRowUi = StyleSheet.create({
  row: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.s12,
    paddingBottom: spacing.sm,
    gap: spacing.s12,
  },
  card: {
    width: LIVE_CARD_WIDTH,
    height: LIVE_CARD_HEIGHT,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#1b1446',
  },
  cover: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: PE_LIVE,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ffffff',
  },
  badgeText: { color: textColor.textOnPrimary, ...typography.label },
  body: { position: 'absolute', left: 12, right: 12, bottom: 12 },
  title: {
    color: textColor.textOnPrimary,
    ...typography.h3,
  },
  place: {
    color: 'rgba(255,255,255,0.82)',
    ...typography.caption,
    marginTop: 3,
  },
});
