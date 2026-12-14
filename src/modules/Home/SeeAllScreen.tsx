import { useCallback, useState } from 'react';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppHeader,
  AppText,
  DeckCard,
  DeckSheet,
  DEFAULT_DECK_FILTERS,
  OptionSheet,
  SORT_OPTIONS,
  SearchFilterHeader,
  applyDeckFilters,
  deckFilterCount,
  occasionOptions,
  useDeckEntrance,
  type DeckFilters,
  type DeckSort,
} from '../../Components';
import type { RootStackParamList } from '../../navigation/types';
import { HERO_ACCENT_COLOR, SEE_ALL_COPY } from './constants';
import { useHomeFeed } from './hooks';
import { OfferCard } from './sections/Offers';
import { CouponSheet } from './sections/CouponSheet';
import { seeAllStyles as s, styles } from './styles';
import { useOpenEvent } from './useOpenEvent';
import { mapAllEvents, mapCoupons } from './utils';
import { countdownFor, deckCardFor, stageFor } from './yourEventsDeck';
import type { CouponOffer, CurrentEventViewModel } from './types';

type SeeAllRouteProp = RouteProp<RootStackParamList, 'SeeAll'>;

/**
 * One Home section, in full.
 *
 * Every section on Home is a preview — the events stop at three, the offers
 * are a carousel most of which is off screen — and each "See all" used to need
 * a destination of its own or, worse, opened one that could not show what it
 * promised. One screen, told which section it is showing.
 *
 * It reads the same feed Home does rather than taking a list through
 * navigation params: a list handed over at tap time is a snapshot, and coming
 * back to it after acting on something would show the state it was in when the
 * customer left.
 */
export function SeeAllScreen() {
  const { params } = useRoute<SeeAllRouteProp>();
  const kind = params.kind;
  const { data, loading, error, refetch } = useHomeFeed();
  const openEvent = useOpenEvent();
  const [openCoupon, setOpenCoupon] = useState<CouponOffer | null>(null);
  /* The event whose sheet is open, and its place in the deck (its colour). */
  const [opened, setOpened] = useState<{
    event: CurrentEventViewModel;
    index: number;
  } | null>(null);
  /* The deck rises in from the bottom each time this screen opens. */
  const [enterKey, replay] = useDeckEntrance();
  useFocusEffect(useCallback(() => replay(), [])); // eslint-disable-line react-hooks/exhaustive-deps

  const copy = SEE_ALL_COPY[kind];
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<DeckFilters>(DEFAULT_DECK_FILTERS);
  const [filterOpen, setFilterOpen] = useState(false);
  const allEvents = kind === 'events' && data ? mapAllEvents(data) : [];
  const events = applyDeckFilters(allEvents, query, filters, {
    occasion: e => e.occasion,
    text: e =>
      [e.title, e.occasion, e.where, e.factsLine, e.stageLabel].join(' '),
    days: e => e.daysToGo,
  });
  const offers = kind === 'offers' && data ? mapCoupons(data)?.items ?? [] : [];
  const count = kind === 'events' ? events.length : offers.length;

  const header =
    kind === 'events' ? (
      <SearchFilterHeader
        title={copy.title}
        onBack={() => navigation.goBack()}
        query={query}
        onQuery={setQuery}
        placeholder="Search your events"
        onFilter={() => setFilterOpen(true)}
        filterCount={deckFilterCount(filters)}
      />
    ) : (
      <AppHeader title={copy.title} compact />
    );

  if (loading && count === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {header}
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={HERO_ACCENT_COLOR} />
        </View>
      </SafeAreaView>
    );
  }

  if (error && count === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {header}
        <View style={styles.centered}>
          <AppText variant="caption" style={styles.errorText}>
            {error.message}
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  const listHeader = count ? (
    <AppText
      variant="caption"
      style={[s.count, kind === 'events' && s.countInDeck]}
    >
      {count === 1 ? copy.countOne : `${count} ${copy.countMany}`}
    </AppText>
  ) : null;

  const empty = (
    <View style={styles.centered}>
      <AppText variant="h2" style={s.emptyTitle}>
        {copy.emptyTitle}
      </AppText>
      <AppText variant="body" style={s.emptyBody}>
        {copy.emptyBody}
      </AppText>
    </View>
  );

  const refresh = <RefreshControl refreshing={loading} onRefresh={refetch} />;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {header}

      {kind === 'events' ? (
        <FlatList
          data={events}
          keyExtractor={event => `${event.source}:${event.refId}`}
          /* A deck: each card tucks under the next (Components/DeckCard). */
          renderItem={({ item, index }) => (
            <DeckCard
              card={deckCardFor(item)}
              index={index}
              enterKey={enterKey}
              onPress={() => setOpened({ event: item, index })}
            />
          )}
          removeClippedSubviews={false}
          contentContainerStyle={[s.list, s.deck]}
          showsVerticalScrollIndicator={false}
          refreshControl={refresh}
          ListHeaderComponent={listHeader}
          ListEmptyComponent={empty}
        />
      ) : (
        <FlatList
          data={offers}
          keyExtractor={offer => offer.id}
          /* The same card the carousel draws, one per row — a coupon found
             here is the same coupon, and a leaner card would be a second place
             for its code and terms to drift. */
          renderItem={({ item }) => (
            <View style={s.offerRow}>
              <OfferCard coupon={item} onPress={() => setOpenCoupon(item)} />
            </View>
          )}
          contentContainerStyle={s.list}
          showsVerticalScrollIndicator={false}
          refreshControl={refresh}
          ListHeaderComponent={listHeader}
          ListEmptyComponent={empty}
        />
      )}

      <CouponSheet coupon={openCoupon} onClose={() => setOpenCoupon(null)} />
      <OptionSheet
        visible={filterOpen}
        groups={[
          {
            title: 'Occasion',
            options: occasionOptions(allEvents.map(e => e.occasion)),
            value: filters.occasion,
            onChange: occasion => setFilters(f => ({ ...f, occasion })),
          },
          {
            title: 'Sort by',
            options: SORT_OPTIONS,
            value: filters.sort,
            onChange: sort =>
              setFilters(f => ({ ...f, sort: sort as DeckSort })),
          },
        ]}
        resultLabel={`Show ${events.length} ${
          events.length === 1 ? 'event' : 'events'
        }`}
        canReset={deckFilterCount(filters) > 0}
        onReset={() => setFilters(DEFAULT_DECK_FILTERS)}
        onClose={() => setFilterOpen(false)}
      />
      <DeckSheet
        card={opened ? deckCardFor(opened.event) : null}
        index={opened?.index ?? 0}
        chips={
          opened
            ? [
                opened.event.closesLabel || countdownFor(opened.event),
                stageFor(opened.event),
              ]
            : []
        }
        details={
          opened
            ? [
                { label: 'Date', value: opened.event.when },
                { label: 'Place', value: opened.event.where },
                { label: 'Guests', value: opened.event.guests },
                { label: 'Quotes', value: opened.event.quotedLabel },
                { label: 'Price range', value: opened.event.spreadLabel },
                { label: 'Waiting on', value: opened.event.awaitingLabel },
              ]
            : []
        }
        primary={{
          label: opened?.event.ctaLabel || 'Open',
          onPress: () => {
            const event = opened?.event;
            setOpened(null);
            if (event) openEvent(event);
          },
        }}
        onClose={() => setOpened(null)}
      />
    </SafeAreaView>
  );
}

export default SeeAllScreen;
