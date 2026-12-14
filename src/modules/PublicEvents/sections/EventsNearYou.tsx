import { useMemo, type ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { AppText } from '../../../Components';
import { usePublicEvents } from '../hooks';
import {
  HOME_EVENT_CARD_WIDTH,
  HOME_EVENT_GAP,
  homeUi as s,
} from '../ui.styles';
import type { EventCard } from '../types';
import { NearEventCard } from './NearEventCard';
import { useWishlist } from '../../Wishlist/store';

interface EventsNearYouProps {
  /**
   * The section's own heading, supplied by Home.
   *
   * Passed in rather than drawn here so it keeps Home's one `SectionHead` —
   * six near-copies drifting a point apart is exactly what that component
   * exists to prevent — while this component still decides whether the
   * section appears at all. Rendering the heading in Home and the body here
   * is what left a title with nothing under it.
   */
  header: ReactNode;
  /** The customer's coordinates. Unused since the distance chip went;
      kept so callers need not change. */
  coordinates?: { latitude: number; longitude: number } | null;
  onOpenEvent: (eventId: string) => void;
}

/**
 * Events near you, on Home.
 *
 * A teaser rather than a second catalogue: a swipeable row of up to eight
 * events, under the occasions,
 * for the customer who opened the app with nothing of their own to plan.
 * "See all" and the Discover tab are where the full list lives, and this does
 * not try to be it.
 *
 * No filter chips: the row shows the most popular events, and the List
 * screen behind "See all" has search and filters.
 */
export function EventsNearYou({ header, onOpenEvent }: EventsNearYouProps) {
  const query = useMemo(() => ({ limit: 8, sort: 'popular' as const }), []);

  const { data, loading, error } = usePublicEvents(query);
  const wishlist = useWishlist();
  const events = data ?? [];

  /*
   * Nothing on sale anywhere, and nothing filtered out: the section has no
   * reason to exist on this customer's Home, so it goes — heading and all.
   *
   * Heading and all is the point. This used to hide only the body, which left
   * "Events near you · See all" sitting over an empty gap, looking like a
   * section that had failed to load. A section with nothing in it should not
   * announce itself.
   */
  if (!loading && !error && events.length === 0) return null;

  return (
    <View>
      {header}

      {events.length === 0 ? (
        /*
         * Which of the three it is, rather than one blank. "Nothing matched
         * your filters" sent to somebody whose connection dropped is a wrong
         * answer, and so is silence.
         */
        <AppText variant="caption" style={s.note}>
          {loading
            ? 'Looking for events…'
            : error
            ? "We couldn't load events just now. Pull down to try again."
            : 'No public events are on sale near you yet.'}
        </AppText>
      ) : (
        /* One row that swipes, with wide cards: a 2-up grid made each card
           half a phone and its words too small to read at a glance. */
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.row}
          decelerationRate="fast"
          snapToInterval={HOME_EVENT_CARD_WIDTH + HOME_EVENT_GAP}
          snapToAlignment="start"
        >
          {events.map((event: EventCard, index: number) => (
            <NearEventCard
              key={event.id}
              event={event}
              index={index}
              onPress={() => onOpenEvent(event.id)}
              saved={wishlist.has('events', event.id)}
              onToggleSaved={() => wishlist.toggle('events', event.id)}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

export default EventsNearYou;
