import { Pressable, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { HOME_COPY } from '../constants';
import { ORG_ACCENT, STAT_LOOK } from '../design';
import { overviewStyles as s } from '../styles';
import type { HomeStats } from '../types';

const COPY = HOME_COPY.overview;
type StatKey = 'enquiries' | 'bookings' | 'earnings' | 'rating';

/**
 * The business at a glance, drawn flat on the page rather than in a card:
 * this month's earnings big with the change on last month, then a hairline
 * and three numbers — new enquiries, active bookings, rating — side by side.
 * Each opens its screen.
 */
export function OverviewCard({
  stats,
  onOpen,
}: {
  stats: HomeStats;
  onOpen: (key: StatKey) => void;
}) {
  const minis: Array<{ key: StatKey; value: string; label: string }> = [
    { key: 'enquiries', value: String(stats.newEnquiries), label: COPY.enquiries },
    { key: 'bookings', value: String(stats.activeBookings), label: COPY.bookings },
    { key: 'rating', value: stats.rating, label: COPY.rating },
  ];

  return (
    <View style={s.wrap}>
      <View style={s.top}>
        <View style={s.topRow}>
          <AppText variant="overline" style={s.eyebrow}>
            {COPY.title}
          </AppText>
          <Pressable
            style={({ pressed }) => [s.link, pressed && s.pressed]}
            onPress={() => onOpen('earnings')}
            hitSlop={8}
            accessibilityRole="button"
          >
            <AppText variant="bodySmall" style={s.linkText}>
              {COPY.open}
            </AppText>
            <EventlyIcon
              name="chevron-right"
              size={18}
              color={ORG_ACCENT.saffron}
            />
          </Pressable>
        </View>
        <View style={s.amountRow}>
          <AppText variant="display" style={s.amount}>
            {stats.monthEarnings}
          </AppText>
          {stats.earningsChange ? (
            <View
              style={[s.change, stats.earningsUp ? s.changeUp : s.changeDown]}
            >
              <EventlyIcon
                name={stats.earningsUp ? 'trending-up' : 'trending-down'}
                size={14}
                color={stats.earningsUp ? ORG_ACCENT.jade : '#c2361f'}
              />
              <AppText
                variant="label"
                style={[s.changeText, stats.earningsUp ? s.upText : s.downText]}
              >
                {stats.earningsChange}
              </AppText>
            </View>
          ) : null}
        </View>
        {!stats.earningsChange && stats.earningsZero ? (
          <AppText variant="caption" style={s.hint}>
            {COPY.nothingYet}
          </AppText>
        ) : null}
      </View>

      <View style={s.stats}>
        {minis.map((m, i) => {
          const look = STAT_LOOK[m.key];
          return (
            <Pressable
              key={m.key}
              style={({ pressed }) => [
                s.stat,
                i > 0 && s.statSplit,
                pressed && s.pressed,
              ]}
              onPress={() => onOpen(m.key)}
              accessibilityRole="button"
              accessibilityLabel={`${m.label}: ${m.value}`}
            >
              <View style={[s.statIcon, { backgroundColor: look.soft }]}>
                <EventlyIcon
                  name={m.key === 'rating' ? 'star' : look.icon}
                  size={17}
                  color={look.ink}
                />
              </View>
              <View style={s.statText}>
                <AppText variant="h3" style={s.statValue}>
                  {m.value}
                </AppText>
                <AppText variant="caption" style={s.statLabel} numberOfLines={2}>
                  {m.label}
                </AppText>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default OverviewCard;
