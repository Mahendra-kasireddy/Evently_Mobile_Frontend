import { Platform, StyleSheet } from 'react-native';
import { PILL } from '../Shared';
import {
  fontWeights,
  headingWeights,
  inputTypography,
  spacing,
  typography,
  sectionTitle,
  TAG,
} from '../../theme';
import {
  ORG_ACCENT,
  ORG_INK,
  ORG_PAPER,
  SEARCH_LOOK,
  STATUS_TONE,
} from './design';
import type { StatusTone } from './types';

const cardShadow = Platform.select({
  ios: {
    shadowColor: ORG_INK.night,
    shadowOpacity: 0.07,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
  },
  android: { elevation: 2 },
  default: {},
}) as object;

const card = {
  backgroundColor: ORG_PAPER.card,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: ORG_PAPER.hairline,
  ...cardShadow,
};

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ORG_PAPER.canvas },
  embedded: { flex: 1 },
  content: { paddingTop: spacing.xs, paddingBottom: spacing.s40 * 2 },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
  },
  title: { color: ORG_INK.ink, ...typography.h3, textAlign: 'center' },
  muted: { color: ORG_INK.inkSoft, ...typography.body, textAlign: 'center' },
  section: {
    marginTop: spacing.s20,
    paddingHorizontal: spacing.md,
    gap: spacing.s12,
  },
  sectionHead: { gap: 2 },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  sectionTitle: { color: ORG_INK.ink, ...sectionTitle },
  urgentTitle: { color: '#c2361f' },
  countBubble: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#c2361f',
  },
  countText: { color: '#ffffff', ...typography.label, ...fontWeights.bold },
  sectionHint: { color: ORG_INK.inkSoft, ...typography.caption },
});

export const headerStyles = StyleSheet.create({
  /* No gap: the back button's own margins match AppHeader's spacing. */
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.s12,
  },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 46,
    paddingHorizontal: spacing.md,
    borderRadius: 23,
    backgroundColor: ORG_PAPER.well,
  },
  pressed: { opacity: 0.7 },
  filter: {
    width: 46,
    height: 46,
    marginLeft: spacing.sm,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ORG_PAPER.well,
  },
  filterOn: {
    backgroundColor: SEARCH_LOOK.chipOn,
    borderColor: SEARCH_LOOK.chipOn,
  },
  filterBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ORG_ACCENT.sindoor,
    borderWidth: 2,
    borderColor: ORG_PAPER.canvas,
  },
  filterBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    lineHeight: 14,
    ...fontWeights.bold,
  },
  input: {
    flex: 1,
    color: ORG_INK.ink,
    ...inputTypography.body,
    paddingVertical: 0,
  },
});

const badge = {
  position: 'absolute' as const,
  flexDirection: 'row' as const,
  alignItems: 'center' as const,
  gap: 4,
  paddingHorizontal: TAG.padX,
  height: TAG.height,
  borderRadius: TAG.radius,
};

export const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: ORG_PAPER.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: ORG_PAPER.hairline,
    overflow: 'hidden',
    ...cardShadow,
  },
  cardUrgent: { borderWidth: 1.5, borderColor: '#f5c9a8' },
  media: { height: 176, backgroundColor: ORG_PAPER.well },
  photo: { width: '100%', height: '100%' },
  photoPast: { opacity: 0.7 },
  status: { ...badge, top: spacing.s12, left: spacing.s12 },
  statusText: { ...typography.label, ...fontWeights.bold },
  dateBadge: {
    ...badge,
    bottom: spacing.s12,
    left: spacing.s12,
    backgroundColor: 'rgba(255,255,255,0.94)',
  },
  dateBadgeText: {
    color: ORG_INK.ink,
    ...typography.label,
    ...fontWeights.bold,
  },
  whenBadge: {
    ...badge,
    bottom: spacing.s12,
    right: spacing.s12,
    backgroundColor: SEARCH_LOOK.badge,
  },
  whenBadgeText: {
    color: '#ffffff',
    ...typography.label,
    ...fontWeights.bold,
  },
  progressTrack: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  progressFill: { height: '100%', backgroundColor: ORG_ACCENT.jade },
  body: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.s12,
    paddingBottom: spacing.md,
    gap: 6,
  },
  title: { color: ORG_INK.ink, ...typography.h3, ...headingWeights.bold },
  metaRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'nowrap' },
  metaPart: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    minWidth: 0,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 8,
    backgroundColor: ORG_INK.inkFaint,
  },
  meta: { color: ORG_INK.inkSoft, ...typography.bodySmall, flexShrink: 1 },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.s12 },
  amount: {
    color: ORG_INK.ink,
    ...typography.bodySmall,
    ...fontWeights.bold,
  },
  paid: {
    color: ORG_ACCENT.jade,
    ...typography.caption,
    ...fontWeights.semibold,
  },
  tasks: { color: ORG_INK.inkFaint, ...typography.caption },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  flex: { flex: 1 },
  respond: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 40,
    paddingHorizontal: spacing.s12,
    borderRadius: 20,
    backgroundColor: ORG_ACCENT.marigoldSoft,
  },
  respondUrgent: { backgroundColor: '#fde4df' },
  respondText: {
    flexShrink: 1,
    color: '#8a5410',
    ...typography.caption,
    ...fontWeights.semibold,
  },
  respondTextUrgent: { color: '#c2361f' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 40,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
    overflow: 'hidden',
  },
  buttonText: {
    color: '#ffffff',
    ...typography.bodySmall,
    ...fontWeights.bold,
  },
});

export const sheetStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(28,19,38,0.4)',
  },
  sheet: {
    backgroundColor: ORG_PAPER.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: spacing.s20,
    paddingBottom: spacing.md,
  },
  grabber: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    marginTop: spacing.sm,
    marginBottom: spacing.s12,
    backgroundColor: ORG_PAPER.hairline,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  title: { color: ORG_INK.ink, ...typography.h2 },
  reset: {
    color: ORG_ACCENT.saffron,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  resetOff: { color: ORG_INK.inkFaint },
  group: { marginTop: spacing.s20, gap: spacing.s12 },
  label: { color: ORG_INK.ink, ...typography.bodySmall, ...fontWeights.bold },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: PILL.height,
    paddingHorizontal: spacing.md,
    borderRadius: PILL.radius,
    borderWidth: PILL.border,
    borderColor: 'transparent',
    backgroundColor: PILL.fill,
  },
  optionOn: { borderColor: ORG_ACCENT.saffron, backgroundColor: PILL.fillOn },
  pressed: { opacity: PILL.pressedOpacity },
  optionText: {
    color: ORG_INK.ink,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  optionTextOn: { ...fontWeights.bold },
  done: {
    height: 50,
    marginTop: spacing.lg,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  doneText: {
    color: '#ffffff',
    ...typography.button,
    ...fontWeights.bold,
  },
});

export const emptyStyles = StyleSheet.create({
  wrap: {
    ...card,
    marginTop: spacing.lg,
    marginHorizontal: spacing.md,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ORG_ACCENT.marigoldSoft,
  },
  link: {
    color: ORG_ACCENT.saffron,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
});

/** A status chip's colours, one pair per tone. */
export const statusToneStyles = Object.fromEntries(
  (Object.keys(STATUS_TONE) as StatusTone[]).map(tone => [
    tone,
    StyleSheet.create({
      box: { backgroundColor: STATUS_TONE[tone].soft },
      text: { color: STATUS_TONE[tone].ink },
    }),
  ]),
) as Record<StatusTone, { box: object; text: object }>;
