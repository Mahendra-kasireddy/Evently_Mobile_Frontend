import { StyleSheet } from 'react-native';
import {
  colors,
  sectionLink,
  sectionTitle,
  spacing,
  typography,
} from '../../../theme';

/**
 * The organizer side's design tokens — the customer app's, exactly: a white
 * page, one orange action colour, ink and muted text, and status colours used
 * only for status. Every organizer screen reads these, so the two sides look
 * like one product.
 */
export const OUI = {
  page: '#ffffff',
  well: '#f3f3f6',
  hairline: '#ebebef',
  ink: '#0e1a33',
  muted: '#6b7385',
  faint: '#a3a8b4',
  accent: '#e8633a',
  accentSoft: '#fff0e8',
  green: '#1f9d6b',
  greenSoft: '#e7f6ee',
  blue: '#2b6fd6',
  blueSoft: '#eaf1fd',
  amber: '#e8a317',
  amberSoft: '#fdf3dc',
  red: '#e0533d',
  redSoft: '#fdecea',
} as const;

export type OuiTone = 'accent' | 'green' | 'blue' | 'amber' | 'red' | 'neutral';

/** Ink and wash for a status tone. */
export const TONE: Record<OuiTone, { ink: string; soft: string }> = {
  accent: { ink: OUI.accent, soft: OUI.accentSoft },
  green: { ink: OUI.green, soft: OUI.greenSoft },
  blue: { ink: OUI.blue, soft: OUI.blueSoft },
  amber: { ink: '#b7790a', soft: OUI.amberSoft },
  red: { ink: OUI.red, soft: OUI.redSoft },
  neutral: { ink: OUI.muted, soft: OUI.well },
};

export const ui = StyleSheet.create({
  page: { flex: 1, backgroundColor: OUI.page },
  pressed: { opacity: 0.7 },

  /* Section heading + "See all". */
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.s12,
  },
  sectionTitle: { ...sectionTitle, color: OUI.ink, flexShrink: 1 },
  sectionLink: { ...sectionLink, color: OUI.accent },
  sectionNote: { color: OUI.muted, ...typography.caption },

  /* Screen header: round back · centred title · round actions. */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.s12,
  },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: OUI.hairline,
  },
  headerTitleBox: { flex: 1, alignItems: 'center' },
  headerTitle: { color: OUI.ink, ...typography.body, fontWeight: '600' },
  headerSub: { color: OUI.muted, ...typography.caption },
  headerSpacer: { width: 44 },

  /* Stat strip: round grey marks, a value, a label. */
  stats: { flexDirection: 'row', paddingHorizontal: spacing.sm },
  stat: { flex: 1, alignItems: 'center' },
  statMark: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: OUI.well,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    color: OUI.ink,
    ...typography.body,
    fontWeight: '700',
    marginTop: spacing.sm,
  },
  statLabel: { color: OUI.muted, ...typography.caption, textAlign: 'center' },

  /* List rows: divided by hairlines, never boxed one by one. */
  list: { paddingHorizontal: spacing.md },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s12,
    paddingVertical: spacing.s12,
  },
  rowRule: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e4e2ea',
  },
  rowMark: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { color: OUI.ink, ...typography.body, fontWeight: '600' },
  rowMeta: { color: OUI.muted, ...typography.caption },

  /* Small pills: an action (solid) or a status (soft). */
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 30,
    paddingHorizontal: 14,
    borderRadius: 15,
  },
  pillText: { ...typography.caption, fontWeight: '600' },

  /* Empty / error state. */
  empty: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  emptyMark: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: OUI.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  emptyTitle: { color: OUI.ink, ...typography.h3, textAlign: 'center' },
  emptyText: { color: OUI.muted, ...typography.bodySmall, textAlign: 'center' },
  emptyAction: {
    marginTop: spacing.sm,
    height: 44,
    paddingHorizontal: spacing.lg,
    borderRadius: 22,
    backgroundColor: OUI.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyActionText: {
    color: '#ffffff',
    ...typography.buttonSmall,
    fontWeight: '600',
  },
  dateTile: {
    width: 44,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateDay: { ...typography.body, fontWeight: '700', lineHeight: 20 },
  dateSub: { ...typography.caption, fontSize: 10, lineHeight: 12 },
  fill: { ...StyleSheet.absoluteFill },
});
