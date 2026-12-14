import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { PE_ACCENT, PE_NAVY } from './styles';

const MUTED = '#6b7385';
const HAIRLINE = '#ebebef';
/** The page behind the ticket — the notches are cut to this colour. */
export const TICKET_PAGE = '#f5f5f8';

/* The e-ticket: a white pass on a soft grey page. */
export const ticketStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: TICKET_PAGE },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: HAIRLINE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { color: PE_NAVY, ...typography.h3 },
  centre: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.s12,
    padding: spacing.lg,
  },
  muted: { color: MUTED, ...typography.bodySmall, textAlign: 'center' },
  retry: {
    height: 44,
    paddingHorizontal: spacing.lg,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: PE_ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryText: { color: PE_ACCENT, ...typography.buttonSmall },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  pass: {
    borderRadius: 24,
    backgroundColor: colors.background,
    overflow: 'hidden',
  },
  passTop: { padding: spacing.md },
  cover: {
    width: '100%',
    aspectRatio: 16 / 10,
    borderRadius: 16,
    backgroundColor: '#1b1438',
  },
  checked: {
    position: 'absolute',
    left: spacing.md + 10,
    top: spacing.md + 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#e8f6ef',
  },
  checkedText: { color: '#1d9e75', ...typography.label, fontWeight: '600' },
  /* Two columns of label over value. */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.md,
    rowGap: spacing.md,
  },
  cell: { width: '50%', paddingRight: spacing.sm },
  key: { color: MUTED, ...typography.caption },
  value: {
    color: PE_NAVY,
    ...typography.body,
    fontWeight: '600',
    marginTop: 2,
  },
  /* The tear line: dashes, with a round bite out of each edge. */
  tear: { height: 28, justifyContent: 'center' },
  dash: {
    marginHorizontal: spacing.lg,
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#dcdce3',
  },
  notch: {
    position: 'absolute',
    top: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: TICKET_PAGE,
  },
  notchLeft: { left: -14 },
  notchRight: { right: -14 },
  stub: {
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    paddingTop: spacing.sm,
    gap: spacing.sm,
  },
  code: { color: PE_NAVY, ...typography.h3, letterSpacing: 2 },
  hint: { color: MUTED, ...typography.caption },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: spacing.md,
  },
  linkText: { color: PE_ACCENT, ...typography.buttonSmall },
  bar: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.s12,
    backgroundColor: colors.background,
  },
  primary: {
    height: 52,
    borderRadius: 26,
    backgroundColor: PE_ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  primaryText: { color: '#ffffff', ...typography.button, fontWeight: '600' },
});
