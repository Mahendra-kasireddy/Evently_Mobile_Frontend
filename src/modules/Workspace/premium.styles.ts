import { Platform, StyleSheet } from 'react-native';
import { spacing, fontWeights, textColor, typography } from '../../theme';

/*
 * The workspace's look: a poster in the occasion's colours, floating cards on
 * a soft lilac page, gradients carrying the colour.
 */
export const WS_PAGE = '#f8f5fb';
const LINE = '#efeaf6';

const lift = Platform.select({
  ios: {
    shadowColor: '#3a2470',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
  },
  android: { elevation: 3 },
});

export const screenUi = StyleSheet.create({
  page: { backgroundColor: WS_PAGE },
});

export const sectionUi = StyleSheet.create({
  section: { marginTop: 22, paddingHorizontal: spacing.md },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  headMark: {
    width: 30,
    height: 30,
    borderRadius: 10,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headTitle: {
    flex: 1,
    color: textColor.textPrimary,
    ...typography.body,
    fontWeight: '600',
  },
  headAside: {
    color: '#7c5cdb',
    ...typography.label,
    paddingVertical: 3,
    paddingHorizontal: 9,
    borderRadius: 999,
    backgroundColor: '#f1ecff',
    overflow: 'hidden',
  },
  card: {
    borderRadius: 22,
    padding: spacing.md,
    backgroundColor: '#ffffff',
    ...lift,
  },

  empty: { alignItems: 'center', paddingVertical: 10, gap: 10 },
  emptyBlob: {
    width: 64,
    height: 64,
    borderRadius: 24,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    textAlign: 'center',
    paddingHorizontal: 12,
  },

  step: { flexDirection: 'row', gap: 12 },
  stepRail: { alignItems: 'center', width: 26 },
  stepMark: {
    width: 26,
    height: 26,
    borderRadius: 13,
    overflow: 'visible',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepMarkTodo: {
    borderWidth: 2,
    borderColor: '#e2dcef',
    backgroundColor: '#ffffff',
  },
  stepLine: {
    width: 2,
    flex: 1,
    minHeight: 18,
    marginVertical: 3,
    borderRadius: 1,
    backgroundColor: '#ece7f6',
  },
  stepLineDone: { backgroundColor: '#8fe0c4' },
  stepBody: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    paddingBottom: 16,
  },
  stepLabel: {
    color: textColor.textDisabled,
    ...typography.body,
    ...fontWeights.medium,
  },
  stepLabelDone: { color: textColor.textPrimary, ...fontWeights.bold },
  stepLabelNow: { color: '#e2477a', ...fontWeights.bold },
  nowHalo: {
    position: 'absolute',
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#f47b4d',
  },
  nowCore: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 7,
    borderColor: '#f47b4d',
    backgroundColor: '#ffffff',
  },
  nowTag: {
    marginTop: 2,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: '#ffe9e0',
  },
  nowTagText: { color: '#d4552e', ...typography.label },

  payHead: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: 6,
  },
  payBig: { color: textColor.textPrimary, ...typography.h2 },
  payOf: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    marginBottom: 5,
  },
  payTrack: {
    height: 10,
    marginTop: 12,
    borderRadius: 5,
    overflow: 'hidden',
    backgroundColor: '#f1edf8',
  },
  payFill: { height: '100%', borderRadius: 5, overflow: 'hidden' },
  payTiles: { flexDirection: 'row', gap: 10, marginTop: 14 },
  payTile: { flex: 1, padding: 12, borderRadius: 16, gap: 4 },
  payTileAdvance: { backgroundColor: '#fff6ef' },
  payTileBalance: { backgroundColor: '#f4f0ff' },
  payTileLabel: { color: textColor.textSecondary, ...typography.label },
  payTileValue: {
    color: textColor.textPrimary,
    ...typography.body,
    fontWeight: '600',
  },
  tag: {
    alignSelf: 'flex-start',
    marginTop: 2,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  tagText: { ...typography.label },
  tagPaid: { backgroundColor: '#dff6ec' },
  tagPaidText: { color: '#0e8a68' },
  tagCash: { backgroundColor: '#ffe9cc' },
  tagCashText: { color: '#b35a07' },
  tagDue: { backgroundColor: '#ffe3e3' },
  tagDueText: { color: '#c2373b' },
  tagLater: { backgroundColor: '#e9e3ff' },
  tagLaterText: { color: '#5a35e0' },
  payFoot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: LINE,
  },
  payFootText: {
    flex: 1,
    color: textColor.textSecondary,
    ...typography.caption,
  },

  task: { flexDirection: 'row', gap: 12, paddingVertical: 10 },
  taskDivider: { borderTopWidth: 1, borderTopColor: LINE },
  taskBar: { width: 4, borderRadius: 2 },
  taskBody: { flex: 1 },
  taskHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  taskTitle: {
    flex: 1,
    color: textColor.textPrimary,
    ...typography.body,
    fontWeight: '600',
  },
  taskPill: { paddingVertical: 3, paddingHorizontal: 9, borderRadius: 999 },
  taskPillText: { ...typography.label },
  taskMeta: {
    color: textColor.textSecondary,
    ...typography.caption,
    marginTop: 3,
  },

  log: { flexDirection: 'row', gap: 12 },
  logRail: { alignItems: 'center', width: 14, paddingTop: 5 },
  logDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: '#d9d1f1',
  },
  logDotLatest: { width: 14, height: 14, borderRadius: 7 },
  logLine: { width: 2, flex: 1, marginVertical: 3, backgroundColor: LINE },
  logBody: { flex: 1, paddingBottom: 14 },
  logLabel: {
    color: textColor.textPrimary,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  logLabelLatest: { ...fontWeights.bold },
  logNote: {
    color: textColor.textSecondary,
    ...typography.caption,
    marginTop: 2,
  },
  logAt: { color: textColor.textDisabled, ...typography.caption, marginTop: 3 },
});
