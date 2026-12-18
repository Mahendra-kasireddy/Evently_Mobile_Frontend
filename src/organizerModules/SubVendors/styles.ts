import { StyleSheet } from 'react-native';
import { fontWeights, spacing, typography } from '../../theme';
import { ORG_ACCENT, ORG_INK, ORG_PAPER } from './design';
import { OUI } from '../Shared/ui';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ORG_PAPER.canvas },
  list: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.s12,
  },
  /* The toolbar runs edge to edge; the list's side padding is for the cards. */
  listHeader: { marginHorizontal: -spacing.md },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
  },
  title: { color: ORG_INK.ink, ...typography.h3, textAlign: 'center' },
  muted: { color: ORG_INK.inkSoft, ...typography.body, textAlign: 'center' },
});

/** The one main action: a gradient pill, in the footer or the empty state. */
/** The one main action: a solid orange pill, in the invite sheet. */
export const actionStyles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: 52,
    paddingHorizontal: spacing.lg,
    borderRadius: 26,
    backgroundColor: OUI.accent,
  },
  buttonDisabled: { opacity: 0.6 },
  text: { color: '#ffffff', ...typography.button, fontWeight: '700' },
});

export const toolbarStyles = StyleSheet.create({
  wrap: { gap: spacing.s12, paddingBottom: spacing.xs },
  summary: {
    marginHorizontal: spacing.md,
    color: OUI.muted,
    ...typography.caption,
  },
  chips: { paddingHorizontal: spacing.md, gap: spacing.sm },
  /* The chosen category shows by its orange border only. */
  chip: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 18,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: OUI.hairline,
    backgroundColor: OUI.page,
  },
  chipOn: { borderColor: OUI.accent },
  chipText: { color: OUI.muted, ...typography.bodySmall, fontWeight: '600' },
  chipTextOn: { color: OUI.accent },
  notice: {
    marginHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 10,
    paddingHorizontal: spacing.s12,
    borderRadius: 12,
    backgroundColor: OUI.accentSoft,
  },
  noticeText: { flex: 1, color: OUI.ink, ...typography.caption },
});

export const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: OUI.page,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: OUI.hairline,
    padding: spacing.md,
    gap: spacing.s12,
  },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.s12 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { color: '#ffffff', ...typography.body, fontWeight: '700' },
  headText: { flex: 1, minWidth: 0, gap: 2 },
  name: { color: OUI.ink, ...typography.body, fontWeight: '600' },
  category: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  categoryText: { color: OUI.muted, ...typography.caption },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  factText: { flex: 1, color: OUI.ink, ...typography.caption },
  factMuted: { color: OUI.muted },
  perf: { gap: 6 },
  perfRow: { flexDirection: 'row', alignItems: 'center' },
  perfLabel: { flex: 1, color: OUI.muted, ...typography.caption },
  perfValue: { color: OUI.ink, ...typography.caption, fontWeight: '700' },
  track: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: OUI.well,
  },
  fill: { height: 6, borderRadius: 3 },
  foot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: spacing.s12,
    borderTopWidth: 1,
    borderTopColor: OUI.hairline,
  },
  eventsText: {
    flex: 1,
    color: OUI.ink,
    ...typography.caption,
    fontWeight: '600',
  },
  remove: { paddingVertical: 4 },
  removeText: { color: OUI.red, ...typography.bodySmall, fontWeight: '600' },
});

export const pendingStyles = StyleSheet.create({
  /* The kit's head and list bring their own side padding. */
  wrap: { marginTop: spacing.lg, marginHorizontal: -spacing.md },
  hint: {
    color: OUI.muted,
    ...typography.caption,
    paddingHorizontal: spacing.md,
    marginTop: -6,
  },
  cancelText: { color: OUI.red, ...typography.bodySmall, fontWeight: '600' },
});

export const sheetStyles = StyleSheet.create({
  root: { flex: 1 },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(28,19,38,0.45)',
  },
  sheet: {
    backgroundColor: ORG_PAPER.canvas,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.s12,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: ORG_PAPER.hairline,
  },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.s12 },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ORG_ACCENT.marigoldSoft,
  },
  title: { flex: 1, color: ORG_INK.ink, ...typography.h2 },
  body: { color: ORG_INK.inkSoft, ...typography.body },
  field: { gap: 6 },
  label: {
    color: ORG_INK.ink,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: ORG_PAPER.hairline,
    backgroundColor: ORG_PAPER.card,
    overflow: 'hidden',
  },
  inputRowError: { borderColor: ORG_ACCENT.sindoor },
  prefix: {
    height: '100%',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRightWidth: 1,
    borderRightColor: ORG_PAPER.hairline,
    backgroundColor: ORG_PAPER.well,
  },
  prefixText: {
    color: ORG_INK.ink,
    ...typography.bodyLarge,
    ...fontWeights.semibold,
  },
  input: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 0,
    color: ORG_INK.ink,
    ...typography.bodyLarge,
    letterSpacing: 1,
  },
  error: { color: ORG_ACCENT.sindoor, ...typography.caption },
  actions: { gap: spacing.s12 },
  cancel: { alignSelf: 'center', paddingVertical: spacing.sm },
  cancelText: {
    color: ORG_INK.inkSoft,
    ...typography.body,
    ...fontWeights.semibold,
  },
});
