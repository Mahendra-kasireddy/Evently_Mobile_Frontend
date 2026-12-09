import { Pressable, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { HOME_COPY as COPY } from '../constants';
import { ORG_INK } from '../design';
import { weekStyles as s } from '../styles';
import type { UpcomingEvent, WeekDay } from '../types';
import { SectionTitle } from './SectionTitle';

/**
 * The week ahead: seven days in a strip — today marked, a dot under any day
 * with an event — and the events themselves as rows below. A quiet week is
 * one line, not an empty card.
 */
export function WeekStrip({
  days,
  events,
  onOpenEvent,
  onOpenCalendar,
}: {
  days: WeekDay[];
  events: UpcomingEvent[];
  onOpenEvent: (event: UpcomingEvent) => void;
  onOpenCalendar: () => void;
}) {
  return (
    <View>
      <SectionTitle
        title={COPY.weekTitle}
        action={COPY.weekCalendar}
        onPressAction={onOpenCalendar}
      />
      <View style={s.card}>
        <View style={s.strip}>
          {days.map(d => (
            <View
              key={d.key}
              style={[s.day, d.isToday && s.dayToday]}
              accessible
              accessibilityLabel={`${d.weekday} ${d.day}${
                d.count ? `, ${d.count} event${d.count > 1 ? 's' : ''}` : ''
              }`}
            >
              <AppText
                variant="label"
                style={[s.weekday, d.isToday && s.todayText]}
              >
                {d.weekday}
              </AppText>
              <AppText
                variant="h3"
                style={[s.date, d.isToday && s.todayText]}
              >
                {d.day}
              </AppText>
              <View
                style={[
                  s.dot,
                  d.count > 0 && (d.isToday ? s.dotToday : s.dotOn),
                ]}
              />
            </View>
          ))}
        </View>

        {events.length === 0 ? (
          <View style={s.empty}>
            <EventlyIcon
              name="calendar-blank-outline"
              size={16}
              color={ORG_INK.inkFaint}
            />
            <AppText variant="caption" style={s.emptyText}>
              {`${COPY.weekEmpty} · ${COPY.weekEmptyHint}`}
            </AppText>
          </View>
        ) : (
          events.map(event => (
            <Pressable
              key={event.id}
              style={({ pressed }) => [s.event, pressed && s.pressed]}
              onPress={() => onOpenEvent(event)}
              accessibilityRole="button"
              accessibilityLabel={`${event.title}, ${event.when}`}
            >
              <View style={s.tile}>
                <AppText variant="h3" style={s.tileDay}>
                  {event.day}
                </AppText>
                <AppText variant="label" style={s.tileMonth}>
                  {event.month}
                </AppText>
              </View>
              <View style={s.eventText}>
                <AppText variant="body" style={s.eventTitle} numberOfLines={1}>
                  {event.title}
                </AppText>
                <AppText variant="caption" style={s.eventMeta} numberOfLines={1}>
                  {[event.when, event.customerName].filter(Boolean).join(' · ')}
                </AppText>
              </View>
              <EventlyIcon
                name="chevron-right"
                size={20}
                color={ORG_INK.inkFaint}
              />
            </Pressable>
          ))
        )}
      </View>
    </View>
  );
}

export default WeekStrip;
