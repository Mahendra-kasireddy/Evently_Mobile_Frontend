import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { spacing, typography } from '../../../theme';
import { OUI, OrgStatStrip } from '../../Shared/ui';
import { HOME_COPY } from '../constants';
import type { HomeStats } from '../types';

const COPY = HOME_COPY.overview;
type StatKey = 'enquiries' | 'bookings' | 'earnings' | 'rating';

/**
 * This month at a glance, flat on the page: the earnings figure with its
 * change, then three figures under round coloured marks — the same strip the
 * customer sees on an organizer's profile. Each one opens where it lives.
 */
export function OverviewCard({
  stats,
  onOpen,
}: {
  stats: HomeStats;
  onOpen: (key: StatKey) => void;
}) {
  return (
    <View>
      <Pressable
        style={({ pressed }) => [s.money, pressed && s.pressed]}
        onPress={() => onOpen('earnings')}
        accessibilityRole="button"
        accessibilityLabel={`${COPY.title}: ${stats.monthEarnings}. Open earnings`}
        testID="org-home-earnings"
      >
        <View style={s.moneyText}>
          <AppText variant="caption" style={s.label}>
            {COPY.title}
          </AppText>
          <View style={s.amountRow}>
            <AppText variant="h1" style={s.amount}>
              {stats.monthEarnings}
            </AppText>
            {stats.earningsChange ? (
              <View style={[s.change, stats.earningsUp ? s.up : s.down]}>
                <EventlyIcon
                  name={stats.earningsUp ? 'trending-up' : 'trending-down'}
                  size={13}
                  color={stats.earningsUp ? OUI.green : OUI.red}
                />
                <AppText
                  variant="caption"
                  style={[
                    s.changeText,
                    { color: stats.earningsUp ? OUI.green : OUI.red },
                  ]}
                >
                  {stats.earningsChange}
                </AppText>
              </View>
            ) : null}
          </View>
          {!stats.earningsChange && stats.earningsZero ? (
            <AppText variant="caption" style={s.label}>
              {COPY.nothingYet}
            </AppText>
          ) : null}
        </View>
        <AppText variant="bodySmall" style={s.link}>
          {COPY.open}
        </AppText>
        <EventlyIcon name="chevron-right" size={18} color={OUI.accent} />
      </Pressable>

      <View style={s.strip}>
        <OrgStatStrip
          items={[
            {
              key: 'enquiries',
              icon: 'message-text-outline',
              tone: 'accent',
              value: String(stats.newEnquiries),
              label: COPY.enquiries,
              onPress: () => onOpen('enquiries'),
            },
            {
              key: 'bookings',
              icon: 'calendar-check-outline',
              tone: 'blue',
              value: String(stats.activeBookings),
              label: COPY.bookings,
              onPress: () => onOpen('bookings'),
            },
            {
              key: 'rating',
              icon: 'star-outline',
              tone: 'amber',
              value: stats.rating,
              label: COPY.rating,
              onPress: () => onOpen('rating'),
            },
          ]}
        />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  money: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
  },
  pressed: { opacity: 0.7 },
  moneyText: { flex: 1 },
  label: { color: OUI.muted, ...typography.caption },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 2,
  },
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
  link: { color: OUI.accent, ...typography.bodySmall, fontWeight: '600' },
  strip: { marginTop: spacing.lg },
});

export default OverviewCard;
