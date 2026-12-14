import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { SEARCH_ACCENT, SEARCH_NAVY_DEEP } from './constants';

export const EVENT_CARD_WIDTH = 256;
export const EXPERT_CARD_WIDTH = 112;
const MUTED = '#6b7385';
const HAIRLINE = '#ebebef';

export const cardStyles = StyleSheet.create({
  /* Event / package card: a photo inset in a white card, then the facts. */
  card: {
    width: EVENT_CARD_WIDTH,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: HAIRLINE,
    backgroundColor: colors.background,
    padding: spacing.sm,
  },
  pressed: { opacity: 0.88 },
  photo: {
    width: '100%',
    height: 140,
    borderRadius: 14,
    backgroundColor: '#1b1438',
  },
  pill: {
    position: 'absolute',
    top: spacing.sm + 8,
    left: spacing.sm + 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: SEARCH_ACCENT,
  },
  pillText: { color: '#ffffff', ...typography.label, fontWeight: '600' },
  heart: {
    position: 'absolute',
    top: spacing.sm + 6,
    right: spacing.sm + 6,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { paddingHorizontal: 4, paddingTop: spacing.sm, gap: 4 },
  title: { color: SEARCH_NAVY_DEEP, ...typography.h3 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  lineText: { flex: 1, color: MUTED, ...typography.caption },
  foot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  price: { color: SEARCH_ACCENT, ...typography.h3 },
  per: { color: MUTED, ...typography.caption, fontWeight: '400' },
  faces: { flexDirection: 'row', alignItems: 'center' },
  face: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  faceShift: { marginLeft: -8 },
  facePlus: { backgroundColor: SEARCH_ACCENT },

  /* Expert card: round photo with a verified tick, name, craft, rating. */
  expert: {
    width: EXPERT_CARD_WIDTH,
    alignItems: 'center',
    paddingVertical: spacing.s12,
    paddingHorizontal: spacing.sm,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: HAIRLINE,
    backgroundColor: colors.background,
    gap: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatarImage: { width: 60, height: 60, borderRadius: 30 },
  avatarText: { color: '#ffffff', ...typography.h3 },
  tick: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expertName: {
    color: SEARCH_NAVY_DEEP,
    ...typography.bodySmall,
    fontWeight: '600',
    textAlign: 'center',
  },
  expertCraft: { color: MUTED, ...typography.caption, textAlign: 'center' },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  ratingText: {
    color: SEARCH_NAVY_DEEP,
    ...typography.caption,
    fontWeight: '600',
  },
});
