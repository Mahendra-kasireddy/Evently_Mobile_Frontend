import { StyleSheet } from 'react-native';
import { colors, spacing, textColor, typography } from '../../theme';

/** The wishlist's one accent: the filled heart's pink. */
export const WISH_PINK = '#ff5a7a';
export const WISH_PINK_SOFT = '#fff0f3';
const HAIRLINE = '#ebebef';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  /* Organizers | Packages | Events — an underline under the chosen one. */
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: HAIRLINE,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.s12,
  },
  tabRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tabText: { color: textColor.textSecondary, ...typography.bodySmall },
  tabTextOn: { color: textColor.textPrimary, fontWeight: '600' },
  tabCount: {
    minWidth: 20,
    paddingHorizontal: 6,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f3f6',
  },
  tabCountOn: { backgroundColor: WISH_PINK_SOFT },
  tabCountText: { color: textColor.textSecondary, ...typography.label },
  tabCountTextOn: { color: WISH_PINK },
  underline: {
    position: 'absolute',
    left: '20%',
    right: '20%',
    bottom: -StyleSheet.hairlineWidth,
    height: 3,
    borderRadius: 2,
    backgroundColor: WISH_PINK,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl * 2,
  },
  /* Two cards to a row for organizers and packages. */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.md,
  },
  card: { width: '48%' },
  pressed: { opacity: 0.85 },
  photoBox: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 18,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  initials: { color: '#ffffff', ...typography.h1 },
  heart: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  cardTitle: {
    color: textColor.textPrimary,
    ...typography.body,
    fontWeight: '600',
    marginTop: spacing.sm,
  },
  cardSub: { color: textColor.textSecondary, ...typography.caption },
  events: { gap: spacing.md },
  eventCard: { width: '100%' },
  /* Loading, error and empty: centred, with one action. */
  message: {
    alignItems: 'center',
    paddingTop: spacing.xl * 2,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  messageIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: WISH_PINK_SOFT,
    marginBottom: spacing.sm,
  },
  messageTitle: {
    color: textColor.textPrimary,
    ...typography.h3,
    textAlign: 'center',
  },
  messageText: {
    color: textColor.textSecondary,
    ...typography.bodySmall,
    textAlign: 'center',
  },
  action: {
    marginTop: spacing.md,
    height: 44,
    paddingHorizontal: spacing.lg,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: textColor.textPrimary,
  },
  actionText: { color: '#ffffff', ...typography.buttonSmall },
  ghost: {
    width: '48%',
    aspectRatio: 0.8,
    borderRadius: 18,
    backgroundColor: '#f3f3f6',
  },
});
