import { useState } from 'react';
import {
  FlatList,
  Image,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import {
  EventlyIcon,
  AppText,
  GradientFill,
  artFor,
  type OccasionArtKey,
} from '../../../Components';
import {
  OTHER_EVENT_CARD_BG,
  OTHER_EVENT_GUTTER,
  otherEventCardStyles as s,
} from '../styles';
import type { CurrentEventViewModel, OccasionTile } from '../types';

/**
 * The photo on the right of each card when the admin has not uploaded one
 * for the occasion — the same bundled pictures the workspace uses.
 */
const OCCASION_PHOTO: Record<OccasionArtKey, number> = {
  wedding: require('../../../assets/images/login_hero.webp'),
  birthday: require('../../../assets/images/login_hero_birthday.webp'),
  naming: require('../../../assets/images/login_hero_naming.jpg'),
  anniversary: require('../../../assets/images/MrandMrs.webp'),
  corporate: require('../../../assets/images/Corporate.jpeg'),
  housewarming: require('../../../assets/images/flowers_workspace.webp'),
};

interface OtherEventsCarouselProps {
  events: CurrentEventViewModel[];
  /** Home's occasion tiles, for any photo an admin uploaded per occasion. */
  occasionTiles: OccasionTile[];
  onOpen: (event: CurrentEventViewModel) => void;
  /** Present only for a brief nobody has been hired off yet. */
  editFor: (event: CurrentEventViewModel) => (() => void) | undefined;
}

/** "29 September 2026" -> "29 Sep 2026"; anything else is shown as it came. */
function shortDate(when: string): string {
  const m = /^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/.exec(when.trim());
  return m ? `${m[1]} ${m[2].slice(0, 3)} ${m[3]}` : when;
}

/** "100" -> "100 guests"; "100 guests" / "50–100 guests" left alone. */
function guestsLabel(guests: string): string {
  const g = guests.trim();
  if (!g) return '';
  return /guest/i.test(g) ? g : `${g} guests`;
}

/** Each stage's dot — waiting is amber, a decision is coral, booked is green. */
const STAGE_DOT: Record<string, string> = {
  draft: '#b9b3c6',
  submitted: '#f5b544',
  quotes_received: '#ff8a5c',
  quote_accepted: '#b49bff',
  booking_created: '#b49bff',
  booking_confirmed: '#3fd3a0',
  in_progress: '#3fd3a0',
  completed: '#7fb0ff',
};

/** "Today", "Tomorrow", "In 12 days" — or '' when there is no date or it has passed. */
function countdownLabel(days: number | null): string {
  if (days === null || days < 0) return '';
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `In ${days} days`;
}

function Separator() {
  return <View style={s.separator} />;
}

/**
 * One other event, as a dark banner: the occasion's photo on the right
 * dissolving into navy on the left, where the stage, a bold two-line title
 * and one line of facts sit in white — and a round white arrow in the corner.
 * The whole card opens the event; the pencil (a brief only) opens the brief.
 */
function EventCard({
  event,
  width,
  photoUrl,
  onPress,
  onEdit,
}: {
  event: CurrentEventViewModel;
  width: number;
  photoUrl: string;
  onPress: () => void;
  onEdit?: () => void;
}) {
  const art = artFor(event.occasion);
  const dot = STAGE_DOT[event.stage] ?? STAGE_DOT.submitted;
  const countdown = countdownLabel(event.daysToGo);
  const progressPct = Math.max(
    4,
    Math.min(100, Math.round(event.progress || 0)),
  );
  const facts = [shortDate(event.when), event.where, guestsLabel(event.guests)]
    .filter(Boolean)
    .join('  ·  ');

  return (
    <TouchableOpacity
      style={[s.card, { width }]}
      activeOpacity={0.9}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={[event.title, event.stageLabel, event.factsLine]
        .filter(Boolean)
        .join('. ')}
      testID={`other-event-${event.source}-${event.refId}`}
    >
      <View style={s.photo} pointerEvents="none">
        <Image
          source={photoUrl ? { uri: photoUrl } : OCCASION_PHOTO[art]}
          style={s.photoImage}
          resizeMode="cover"
        />
      </View>
      {/* Navy over the left, clearing to the photo on the right; and a
          little at the foot so the arrow and facts always read. */}
      <GradientFill
        colors={[OTHER_EVENT_CARD_BG, OTHER_EVENT_CARD_BG]}
        opacities={[1, 0]}
        direction="across"
        style={s.fadeAcross}
      />
      <GradientFill
        colors={[OTHER_EVENT_CARD_BG, OTHER_EVENT_CARD_BG]}
        opacities={[0, 0.55]}
        direction="down"
      />

      <View style={s.content}>
        <View style={s.pillRow}>
          <View style={s.pill}>
            <View style={[s.pillDot, { backgroundColor: dot }]} />
            <AppText variant="label" style={s.pillText} numberOfLines={1}>
              {event.stageLabel || 'Upcoming'}
            </AppText>
          </View>
          {countdown ? (
            <AppText variant="label" style={s.countdownText}>
              {countdown}
            </AppText>
          ) : null}
        </View>

        <View style={s.textBlock}>
          <AppText variant="h2" style={s.title} numberOfLines={2}>
            {event.title}
          </AppText>
          {facts ? (
            <AppText variant="bodySmall" style={s.facts} numberOfLines={2}>
              {facts}
            </AppText>
          ) : null}
        </View>
      </View>

      {/* Drawn as a button, pressed as part of the card: it opens what the
          card opens. */}
      <View style={s.arrow} accessibilityElementsHidden>
        <EventlyIcon name="arrow-right" size={20} color={OTHER_EVENT_CARD_BG} />
      </View>

      {/* How far along the event is, as a hairline along the foot. */}
      <View style={s.progressTrack} pointerEvents="none">
        <View
          style={[
            s.progressFill,
            { width: `${progressPct}%`, backgroundColor: dot },
          ]}
        />
      </View>

      {onEdit ? (
        <TouchableOpacity
          style={s.edit}
          activeOpacity={0.7}
          onPress={onEdit}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={`Edit the brief for ${event.title}`}
          testID={`edit-brief-${event.refId}`}
        >
          <EventlyIcon name="pencil-outline" size={15} color="#ffffff" />
        </TouchableOpacity>
      ) : null}
    </TouchableOpacity>
  );
}

/**
 * The customer's other live events, one banner card at a time.
 *
 * A paged row rather than a stack: however many events there are, the section
 * stays one card tall, and the dots say how many more are a swipe away.
 */
export function OtherEventsCarousel({
  events,
  occasionTiles,
  onOpen,
  editFor,
}: OtherEventsCarouselProps) {
  const { width: screenWidth } = useWindowDimensions();
  const cardWidth = screenWidth - OTHER_EVENT_GUTTER * 2;
  const [page, setPage] = useState(0);

  const photoFor = (event: CurrentEventViewModel) => {
    const key = event.occasion.trim().toLowerCase();
    const tile = occasionTiles.find(
      t => t.id.toLowerCase() === key || t.label.toLowerCase() === key,
    );
    return tile?.photoUrl ?? '';
  };

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(
      e.nativeEvent.contentOffset.x / (cardWidth + OTHER_EVENT_GUTTER / 2),
    );
    if (next !== page) setPage(next);
  };

  return (
    <View>
      <FlatList
        data={events}
        horizontal
        keyExtractor={event => `${event.source}:${event.refId}`}
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardWidth + OTHER_EVENT_GUTTER / 2}
        decelerationRate="fast"
        disableIntervalMomentum
        contentContainerStyle={s.listContent}
        ItemSeparatorComponent={Separator}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            width={cardWidth}
            photoUrl={photoFor(item)}
            onPress={() => onOpen(item)}
            onEdit={editFor(item)}
          />
        )}
      />

      {events.length > 1 ? (
        <View style={s.dots} accessibilityElementsHidden>
          {events.map((event, index) => (
            <View
              key={`${event.source}:${event.refId}`}
              style={[s.dot, index === page && s.dotActive]}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}

export default OtherEventsCarousel;
