import { StyleSheet } from 'react-native';
import { OUI } from '../Shared/ui';
import { fontWeights, spacing, typography } from '../../theme';
import { ORG_INK, ORG_PAPER } from './design';

export const styles = StyleSheet.create({
  embedded: { flex: 1 },
  container: { flex: 1, backgroundColor: ORG_PAPER.canvas },
  /* Cards draw their own 16pt gutters; the bottom clears the tab bar. */
  list: { paddingBottom: spacing.s40 * 2 + spacing.lg },
  listHeader: { marginBottom: spacing.s12 },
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

export const toolbarStyles = StyleSheet.create({
  /* The pill row brings its own bottom spacing. */
  wrap: { gap: spacing.s12 },
  search: {
    marginHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 46,
    paddingHorizontal: spacing.s12,
    borderRadius: 23,
    backgroundColor: ORG_PAPER.well,
  },
  input: {
    flex: 1,
    color: ORG_INK.ink,
    ...typography.body,
    paddingVertical: 0,
  },
  chips: { paddingHorizontal: spacing.md, gap: spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: ORG_PAPER.hairline,
    backgroundColor: ORG_PAPER.card,
  },
  chipOn: { backgroundColor: ORG_INK.ink, borderColor: ORG_INK.ink },
  chipText: {
    color: ORG_INK.ink,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  chipTextOn: { color: '#ffffff' },
  count: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: 5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ORG_PAPER.well,
  },
  countOn: { backgroundColor: 'rgba(255,255,255,0.2)' },
  countText: { color: ORG_INK.inkSoft, ...typography.label },
  countTextOn: { color: '#ffffff' },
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
  noticeText: { flex: 1, color: OUI.accent, ...typography.caption },
});
