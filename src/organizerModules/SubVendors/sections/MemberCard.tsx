import { ActivityIndicator, Pressable, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { OUI, OrgPill } from '../../Shared/ui';
import { SUBVENDORS_COPY as COPY } from '../constants';
import { AVATAR_TINTS, CHIP_OUI, PERFORMANCE_TONE } from '../design';
import { cardStyles as s } from '../styles';
import type { MemberItem } from '../types';
import { performanceTone } from '../utils';

function tintFor(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i += 1) sum += id.charCodeAt(i);
  return AVATAR_TINTS[sum % AVATAR_TINTS.length];
}

/**
 * One person on the team: who they are, what they do and where, what they
 * charge, and how reliably they've delivered — with Remove as the one action.
 */
export function MemberCard({
  item,
  removing,
  onRemove,
}: {
  item: MemberItem;
  removing: boolean;
  onRemove: () => void;
}) {
  const perf = item.performance;
  const barColor =
    perf === null ? OUI.faint : PERFORMANCE_TONE[performanceTone(perf)];
  const facts = [item.serviceArea, item.rate || COPY.rateMissing]
    .filter(Boolean)
    .join(' · ');

  return (
    <View style={s.card}>
      <View style={s.head}>
        <View style={[s.avatar, { backgroundColor: tintFor(item.linkId) }]}>
          <AppText variant="body" style={s.initials}>
            {item.initials}
          </AppText>
        </View>
        <View style={s.headText}>
          <AppText variant="body" style={s.name} numberOfLines={1}>
            {item.name}
          </AppText>
          <View style={s.category}>
            <EventlyIcon name={item.categoryIcon} size={14} color={OUI.muted} />
            <AppText variant="caption" style={s.categoryText}>
              {item.categoryLabel}
            </AppText>
          </View>
        </View>
        <OrgPill label={item.chip.label} tone={CHIP_OUI[item.chip.tone]} />
      </View>

      <View style={s.fact}>
        <EventlyIcon name="map-marker-outline" size={15} color={OUI.muted} />
        <AppText
          variant="caption"
          style={[s.factText, !item.rate && s.factMuted]}
          numberOfLines={1}
        >
          {facts}
        </AppText>
      </View>

      <View style={s.perf}>
        <View style={s.perfRow}>
          <AppText variant="caption" style={s.perfLabel}>
            {COPY.performance}
          </AppText>
          <AppText variant="caption" style={s.perfValue}>
            {perf === null ? COPY.noJobsYet : `${perf}%`}
          </AppText>
        </View>
        <View
          style={s.track}
          accessibilityRole="progressbar"
          accessibilityLabel={COPY.performance}
          accessibilityValue={{ min: 0, max: 100, now: perf ?? 0 }}
        >
          {perf !== null ? (
            <View
              style={[
                s.fill,
                { width: `${Math.max(3, perf)}%`, backgroundColor: barColor },
              ]}
            />
          ) : null}
        </View>
      </View>

      <View style={s.foot}>
        <EventlyIcon
          name="calendar-check-outline"
          size={16}
          color={OUI.green}
        />
        <AppText variant="caption" style={s.eventsText}>
          {COPY.eventsDone(item.eventsDone)}
        </AppText>
        <Pressable
          style={s.remove}
          onPress={onRemove}
          disabled={removing}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`${COPY.remove} ${item.name}`}
          accessibilityState={{ disabled: removing, busy: removing }}
        >
          {removing ? (
            <ActivityIndicator size="small" color={OUI.red} />
          ) : (
            <AppText variant="bodySmall" style={s.removeText}>
              {COPY.remove}
            </AppText>
          )}
        </Pressable>
      </View>
    </View>
  );
}

export default MemberCard;
