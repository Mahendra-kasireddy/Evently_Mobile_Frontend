import { Image, StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { AppText, EventlyIcon, PressableScale } from '../../../Components';
import { spacing, typography } from '../../../theme';
import { EVENT_PHOTO } from '../../Events/design';
import type { EventItem } from '../../Events/types';
import { OUI } from '../../Shared/ui';
import { HOME_COPY } from '../constants';

const COPY = HOME_COPY.nextEvent;

/** A dark wash up from the foot of a photo, so white text reads on it. */
export function PhotoShade({ id }: { id: string }) {
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      width="100%"
      height="100%"
      preserveAspectRatio="none"
    >
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#000000" stopOpacity={0.15} />
          <Stop offset="0.4" stopColor="#000000" stopOpacity={0} />
          <Stop offset="1" stopColor="#000000" stopOpacity={0.75} />
        </LinearGradient>
      </Defs>
      <Rect x={0} y={0} width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

/**
 * The next booked event, big: its occasion photo edge to edge with a countdown
 * on it, the title and who it's for, and the tasks still to do. Tap to open.
 */
export function NextEventCard({
  event,
  onOpen,
}: {
  event: EventItem;
  onOpen: () => void;
}) {
  const left = event.tasksTotal - event.tasksDone;
  const meta = [event.customerName, event.location].filter(Boolean).join(' · ');
  return (
    <PressableScale
      style={s.card}
      onPress={onOpen}
      accessibilityRole="button"
      accessibilityLabel={`${COPY.label}: ${event.title}, ${event.when}. ${COPY.open}`}
      testID="org-home-next-event"
    >
      <Image
        source={
          event.photoUri ? { uri: event.photoUri } : EVENT_PHOTO[event.art]
        }
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <PhotoShade id="orgNextShade" />

      <View style={s.top}>
        <View style={s.label}>
          <EventlyIcon name="star-four-points" size={12} color={OUI.accent} />
          <AppText variant="caption" style={s.labelText}>
            {COPY.label}
          </AppText>
        </View>
        <View style={s.when}>
          <AppText variant="caption" style={s.whenText}>
            {event.when}
          </AppText>
        </View>
      </View>

      <View style={s.foot}>
        <View style={s.footText}>
          <AppText variant="h2" style={s.title} numberOfLines={2}>
            {event.title}
          </AppText>
          {meta ? (
            <AppText variant="caption" style={s.meta} numberOfLines={1}>
              {meta}
            </AppText>
          ) : null}
          <View style={s.facts}>
            {event.day ? (
              <View style={s.fact}>
                <EventlyIcon name="calendar" size={14} color="#ffffff" />
                <AppText variant="caption" style={s.factText}>
                  {`${event.day} ${event.month}`}
                </AppText>
              </View>
            ) : null}
            {event.tasksTotal > 0 ? (
              <View style={s.fact}>
                <EventlyIcon
                  name="clipboard-check-outline"
                  size={14}
                  color="#ffffff"
                />
                <AppText variant="caption" style={s.factText}>
                  {left > 0 ? COPY.tasksLeft(left) : COPY.tasksDone}
                </AppText>
              </View>
            ) : null}
          </View>
        </View>
        <View style={s.go}>
          <EventlyIcon name="arrow-right" size={20} color="#ffffff" />
        </View>
      </View>
    </PressableScale>
  );
}

const s = StyleSheet.create({
  card: {
    height: 230,
    marginHorizontal: spacing.md,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: OUI.ink,
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between' },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 26,
    paddingHorizontal: 10,
    borderRadius: 13,
    backgroundColor: '#ffffff',
  },
  labelText: { color: OUI.ink, ...typography.caption, fontWeight: '700' },
  when: {
    height: 26,
    paddingHorizontal: 10,
    borderRadius: 13,
    justifyContent: 'center',
    backgroundColor: OUI.accent,
  },
  whenText: { color: '#ffffff', ...typography.caption, fontWeight: '700' },
  foot: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.s12 },
  footText: { flex: 1, gap: 2 },
  title: { color: '#ffffff', ...typography.h2 },
  meta: { color: 'rgba(255,255,255,0.85)', ...typography.caption },
  facts: { flexDirection: 'row', gap: spacing.s12, marginTop: 6 },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  factText: { color: '#ffffff', ...typography.caption, fontWeight: '600' },
  go: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: OUI.accent,
  },
});

export default NextEventCard;
