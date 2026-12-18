import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { AppText, PressableScale } from '../../../Components';
import { spacing, typography } from '../../../theme';
import { EVENT_PHOTO } from '../../Events/design';
import type { EventItem } from '../../Events/types';
import { OUI, OrgSectionHead } from '../../Shared/ui';
import { HOME_COPY } from '../constants';

const COPY = HOME_COPY.comingUp;
const CARD_WIDTH = 200;

/** The bookings after the next one, as photo cards to swipe through. */
export function ComingUp({
  events,
  onOpen,
  onSeeAll,
}: {
  events: EventItem[];
  onOpen: (event: EventItem) => void;
  onSeeAll: () => void;
}) {
  if (events.length === 0) return null;
  return (
    <View>
      <OrgSectionHead
        title={COPY.title}
        action={COPY.seeAll}
        onAction={onSeeAll}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.row}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + spacing.s12}
      >
        {events.map(event => (
          <PressableScale
            key={event.id}
            style={s.card}
            onPress={() => onOpen(event)}
            accessibilityRole="button"
            accessibilityLabel={`${event.title}, ${event.when}`}
          >
            <View style={s.photo}>
              <Image
                source={
                  event.photoUri
                    ? { uri: event.photoUri }
                    : EVENT_PHOTO[event.art]
                }
                style={s.image}
                resizeMode="cover"
              />
              {event.day ? (
                <View style={s.date}>
                  <AppText variant="body" style={s.day}>
                    {event.day}
                  </AppText>
                  <AppText variant="caption" style={s.month}>
                    {event.month}
                  </AppText>
                </View>
              ) : null}
            </View>
            <AppText variant="body" style={s.title} numberOfLines={1}>
              {event.title}
            </AppText>
            <AppText variant="caption" style={s.meta} numberOfLines={1}>
              {[event.when, event.customerName].filter(Boolean).join(' · ')}
            </AppText>
          </PressableScale>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  row: { paddingHorizontal: spacing.md, gap: spacing.s12 },
  card: { width: CARD_WIDTH },
  photo: {
    height: 130,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: OUI.well,
  },
  image: { width: '100%', height: '100%' },
  date: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 42,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  day: {
    color: OUI.accent,
    ...typography.body,
    fontWeight: '700',
    lineHeight: 20,
  },
  month: { color: OUI.ink, fontSize: 10, lineHeight: 12 },
  title: {
    color: OUI.ink,
    ...typography.body,
    fontWeight: '600',
    marginTop: spacing.sm,
  },
  meta: { color: OUI.muted, ...typography.caption },
});

export default ComingUp;
