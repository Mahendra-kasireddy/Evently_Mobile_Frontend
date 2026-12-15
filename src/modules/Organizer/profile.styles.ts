import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../theme';

export const P_ACCENT = '#e8633a';
export const P_INK = '#0e1a33';
export const P_MUTED = '#6b7385';
export const P_HERO = '#f2f1f5';
const HAIRLINE = '#ebe9f0';
export const HERO_HEIGHT = 300;

export const ps = StyleSheet.create({
  page: { flex: 1, backgroundColor: P_HERO },
  scroll: { paddingBottom: spacing.xl },

  /* Header: back · "Organizer" · heart · share. */
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    gap: spacing.sm,
  },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1a2e5a',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  barTitle: {
    flex: 1,
    textAlign: 'center',
    color: P_INK,
    ...typography.body,
    fontWeight: '600',
  },

  /* The hero: who they are on the left, their portrait on the right. */
  hero: { height: HERO_HEIGHT, overflow: 'hidden' },
  /* A soft ring behind the portrait, as in the reference. */
  ring: {
    position: 'absolute',
    right: -40,
    top: 30,
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 28,
    borderColor: 'rgba(255,255,255,0.7)',
  },
  /* The portrait: an arch standing on the sheet, so any photo reads as a
     portrait rather than a pasted rectangle. */
  portrait: {
    position: 'absolute',
    right: spacing.md,
    bottom: 0,
    width: '44%',
    height: HERO_HEIGHT - 40,
    borderTopLeftRadius: 90,
    borderTopRightRadius: 90,
    overflow: 'hidden',
    backgroundColor: '#e4e1ea',
  },
  portraitImage: { width: '100%', height: '100%' },
  monogramText: {
    color: '#ffffff',
    fontSize: 52,
    lineHeight: 60,
    fontWeight: '700',
  },
  monogram: { alignItems: 'center', justifyContent: 'center' },
  heroText: { position: 'absolute', left: spacing.md, top: 28, width: '50%' },
  category: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.background,
  },
  categoryText: { color: P_MUTED, ...typography.caption },
  name: {
    color: P_INK,
    ...typography.h2,
    fontSize: 24,
    lineHeight: 30,
    marginTop: spacing.s12,
  },
  verified: { marginTop: 4 },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: spacing.sm,
  },
  ratingText: { color: P_INK, ...typography.bodySmall, fontWeight: '600' },
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.md,
    paddingHorizontal: 14,
    height: 34,
    borderRadius: 17,
    backgroundColor: P_ACCENT,
  },
  pillText: { color: '#ffffff', ...typography.caption, fontWeight: '600' },

  /* The white sheet over the hero's foot. */
  sheet: {
    marginTop: -24,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.background,
    paddingTop: spacing.s20,
    minHeight: 500,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.sm,
  },
  stat: { alignItems: 'center', flex: 1 },
  statMark: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f4f3f7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    color: P_INK,
    ...typography.body,
    fontWeight: '700',
    marginTop: spacing.sm,
  },
  statPlus: { color: P_ACCENT },
  statLabel: { color: P_MUTED, ...typography.caption },

  /* About · Gallery · Reviews, an underline under the chosen one. */
  tabs: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: HAIRLINE,
    paddingHorizontal: spacing.sm,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: spacing.s12 },
  tabText: { color: P_MUTED, ...typography.bodySmall },
  tabTextOn: { color: P_ACCENT, fontWeight: '600' },
  tabLine: {
    position: 'absolute',
    bottom: -1,
    width: 48,
    height: 3,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    backgroundColor: P_ACCENT,
  },
  tabBody: { paddingTop: spacing.md },

  /* Gallery: "Photos (48)", two to a row. */
  galleryHead: {
    color: P_INK,
    ...typography.body,
    fontWeight: '600',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.s12,
  },
  galleryCount: { color: P_ACCENT },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.s12,
    paddingHorizontal: spacing.md,
  },
  photo: {
    width: '48%',
    aspectRatio: 0.95,
    borderRadius: 16,
    backgroundColor: '#ece9f3',
  },

  /* About. */
  aboutTitle: {
    color: P_INK,
    ...typography.body,
    fontWeight: '600',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  aboutText: {
    color: P_MUTED,
    ...typography.bodySmall,
    paddingHorizontal: spacing.md,
  },
  readMore: { color: P_ACCENT, fontWeight: '600' },
  place: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    marginTop: spacing.s12,
  },
  placeText: { flex: 1, color: P_INK, ...typography.bodySmall },
  empty: {
    color: P_MUTED,
    ...typography.bodySmall,
    textAlign: 'center',
    padding: spacing.lg,
  },
});
