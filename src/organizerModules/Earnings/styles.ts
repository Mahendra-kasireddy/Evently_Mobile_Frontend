import { StyleSheet } from 'react-native';
import { spacing, typography } from '../../theme';
import { OUI } from '../Shared/ui';

export const CHART_HEIGHT = 120;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: OUI.page },
  content: { paddingBottom: spacing.s40 },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
  },
  title: { color: OUI.ink, ...typography.h3, textAlign: 'center' },
  muted: { color: OUI.muted, ...typography.body, textAlign: 'center' },
  /* A section whose head and list carry their own side padding. */
  sectionFlush: { marginTop: spacing.lg },
  section: { marginTop: spacing.lg },
  card: {
    marginHorizontal: spacing.md,
    padding: spacing.md,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: OUI.hairline,
    backgroundColor: OUI.page,
  },
});

/* Period chips: the chosen one shows by its orange border only. */
export const periodStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  chip: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: OUI.hairline,
    backgroundColor: OUI.page,
  },
  chipOn: { borderColor: OUI.accent },
  text: { color: OUI.muted, ...typography.bodySmall, fontWeight: '600' },
  textOn: { color: OUI.accent },
});

/* The take-home figure, flat on the page like Home's overview. */
export const heroStyles = StyleSheet.create({
  money: { paddingHorizontal: spacing.md, marginTop: spacing.md, gap: 2 },
  label: { color: OUI.muted, ...typography.caption },
  amountRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  amount: { color: OUI.ink, ...typography.h1 },
  change: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    height: 24,
    borderRadius: 12,
  },
  up: { backgroundColor: OUI.greenSoft },
  down: { backgroundColor: OUI.redSoft },
  changeText: { ...typography.caption, fontWeight: '600' },
  strip: { marginTop: spacing.lg },
});

export const chartStyles = StyleSheet.create({
  bars: {
    height: CHART_HEIGHT + 40,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  col: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  top: { color: OUI.accent, ...typography.label, fontWeight: '700' },
  bar: { width: '100%', borderRadius: 8, backgroundColor: OUI.accentSoft },
  barOn: { backgroundColor: OUI.accent },
  label: { color: OUI.muted, ...typography.label },
  labelOn: { color: OUI.ink, fontWeight: '700' },
  empty: { color: OUI.muted, ...typography.bodySmall },
  mixBar: {
    flexDirection: 'row',
    height: 14,
    borderRadius: 7,
    overflow: 'hidden',
    gap: 2,
  },
  mixSlice: { height: '100%' },
  legend: { marginTop: spacing.s12, gap: 8 },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendName: { flex: 1, color: OUI.ink, ...typography.bodySmall },
  legendPct: { color: OUI.ink, ...typography.bodySmall, fontWeight: '700' },
});

export const paymentStyles = StyleSheet.create({
  side: { alignItems: 'flex-end', gap: 3 },
  amount: { color: OUI.ink, ...typography.body, fontWeight: '700' },
  net: { color: OUI.muted, ...typography.caption },
});
