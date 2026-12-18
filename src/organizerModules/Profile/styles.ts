import { StyleSheet } from 'react-native';
import { OUI } from '../Shared/ui';
import { fontWeights, spacing, typography } from '../../theme';
import { ORG_ACCENT, ORG_INK, ORG_PAPER } from './design';

/* Flat, like the rest of the organizer side: hairlines, no shadows. */
const cardShadow = {};

const card = {
  backgroundColor: ORG_PAPER.card,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: ORG_PAPER.hairline,
  ...cardShadow,
};

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ORG_PAPER.canvas },
  content: { paddingBottom: spacing.xl },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
  },
  title: { color: ORG_INK.ink, ...typography.h3, textAlign: 'center' },
  muted: { color: ORG_INK.inkSoft, ...typography.body, textAlign: 'center' },
  notice: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.s12,
    borderRadius: 12,
    backgroundColor: '#fdecea',
  },
  noticeText: { color: '#e0533d', ...typography.caption },
});

export const identityStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s12,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  ring: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: OUI.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 66,
    height: 66,
    borderRadius: 33,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: OUI.accentSoft,
  },
  avatarImage: { width: '100%', height: '100%' },
  avatarText: { color: OUI.accent, ...typography.h2 },
  camera: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: OUI.page,
    backgroundColor: OUI.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1, minWidth: 0, gap: 3 },
  name: { color: OUI.ink, ...typography.h3 },
  subtitle: { color: OUI.muted, ...typography.caption },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 2 },
  edit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 32,
    paddingHorizontal: spacing.s12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: OUI.hairline,
  },
  pressed: { opacity: 0.7 },
  editText: { color: OUI.accent, ...typography.caption, fontWeight: '600' },
  stats: { marginTop: spacing.lg },
});

const TILE = 92;

export const workStyles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg },
  head: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    marginBottom: 8,
  },
  title: { color: ORG_INK.ink, ...typography.h3 },
  hint: { color: ORG_INK.inkSoft, ...typography.caption },
  strip: { paddingHorizontal: spacing.md, gap: spacing.sm },
  tile: {
    width: TILE,
    height: TILE,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: ORG_PAPER.well,
  },
  image: { width: '100%', height: '100%' },
  remove: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(28,19,38,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  add: {
    width: TILE,
    height: TILE,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: ORG_ACCENT.saffron,
    backgroundColor: ORG_ACCENT.marigoldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addText: {
    color: ORG_ACCENT.saffron,
    ...typography.label,
    ...fontWeights.semibold,
  },
  empty: {
    ...card,
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    padding: spacing.md,
  },
  emptyText: { color: ORG_INK.inkSoft, ...typography.caption },
});

export const groupStyles = StyleSheet.create({
  group: { marginTop: spacing.lg },
  hint: { color: OUI.muted, ...typography.caption },
});

export const editStyles = StyleSheet.create({
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl * 2,
    gap: spacing.lg,
  },
  field: { gap: 6 },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  label: {
    color: ORG_INK.ink,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  counter: { color: ORG_INK.inkFaint, ...typography.label },
  input: {
    minHeight: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: ORG_PAPER.hairline,
    backgroundColor: ORG_PAPER.card,
    paddingHorizontal: spacing.s12,
    paddingVertical: 12,
    color: ORG_INK.ink,
    ...typography.body,
  },
  inputMulti: { minHeight: 130, textAlignVertical: 'top' },
  inputError: { borderColor: '#e0533d' },
  hint: { color: ORG_INK.inkSoft, ...typography.caption },
  error: { color: '#e0533d', ...typography.caption },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: ORG_PAPER.hairline,
    backgroundColor: ORG_PAPER.card,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  chipOn: { borderColor: ORG_ACCENT.saffron },
  chipText: { color: ORG_INK.ink, ...typography.bodySmall },
  chipTextOn: { color: ORG_ACCENT.saffron, ...fontWeights.semibold },
  footer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.s12,
    borderTopWidth: 1,
    borderTopColor: ORG_PAPER.hairline,
    backgroundColor: ORG_PAPER.canvas,
    gap: spacing.sm,
  },
  saveError: { color: '#e0533d', ...typography.caption, textAlign: 'center' },
});
