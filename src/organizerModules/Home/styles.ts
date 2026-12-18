import { StyleSheet } from 'react-native';
import {
  fontWeights,
  spacing,
  textColor,
  typography,
  sectionTitle,
  sectionLink,
} from '../../theme';
import { ORG_ACCENT, ORG_INK, ORG_PAPER } from './design';
import { OUI } from '../Shared/ui';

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
  /* Each section draws its own 16pt gutters (rows, strips, headings). */
  section: { marginTop: spacing.lg },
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
  card: {
    marginHorizontal: spacing.md,
    padding: spacing.md,
    gap: spacing.s12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: OUI.hairline,
    backgroundColor: OUI.page,
  },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.s12 },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headText: { flex: 1, minWidth: 0 },
  title: { color: OUI.ink, ...typography.body, ...fontWeights.semibold },
  body: { color: OUI.muted, ...typography.caption, marginTop: 2 },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: OUI.well,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 3, backgroundColor: OUI.accent },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  count: { color: OUI.muted, ...typography.caption },
  next: {
    color: OUI.accent,
    ...typography.caption,
    ...fontWeights.semibold,
    flexShrink: 1,
  },
  percent: { color: OUI.ink, ...typography.caption, ...fontWeights.semibold },
});
