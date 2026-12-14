import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
  type RouteProp,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppText,
  DeckCard,
  DeckSheet,
  EventlyIcon,
  GradientFill,
  OptionSheet,
  SearchFilterHeader,
  useReducedMotion,
} from '../../Components';
import type { RootStackParamList } from '../../navigation/types';
import type { NormalizedApiError } from '../../services/errors';
import { useHomeFeed } from '../Home/hooks';
import { CouponSheet } from '../Home/sections/CouponSheet';
import { OfferCard } from '../Home/sections/Offers';
import type { CouponOffer } from '../Home/types';
import { useOpenEvent } from '../Home/useOpenEvent';
import {
  mapAllEvents,
  mapBookedEvents,
  mapCoupons,
  mapOccasions,
} from '../Home/utils';
import {
  bookedDeckCard,
  bookedSheetFor,
  deckCardFor,
  deckSheetFor,
} from '../Home/yourEventsDeck';
import {
  applyListFilters,
  facetOptions,
  filterCount,
  initialFilters,
  type ListFilterState,
} from './filtering';
import {
  LIST_CONFIG,
  bookedTile,
  couponTile,
  occasionTile,
  useFetchedTiles,
  yourEventTile,
} from './sources';
import {
  INK,
  LIGHT_PAGE,
  PAGE,
  SCRIM,
  TILE_HEIGHTS,
  styles as s,
} from './styles';
import type { ListKind, ListTile } from './types';
import { NearEventCard } from '../PublicEvents/sections/NearEventCard';
import { useWishlist } from '../Wishlist/store';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/** Show the back-to-top button once the list has moved this far. */
const FAB_AFTER = 400;

/** One photo tile: the picture, a dark fade at its foot, the name and a line. */
function Tile({
  tile,
  height,
  order,
  onPress,
  saved,
  onToggleSaved,
}: {
  tile: ListTile;
  height: number;
  /** Position in the grid, for the staggered entrance. */
  order: number;
  onPress: () => void;
  /** The wishlist heart; drawn only when `onToggleSaved` is given. */
  saved?: boolean;
  onToggleSaved?: () => void;
}) {
  const reduced = useReducedMotion();
  const enter = useRef(new Animated.Value(reduced ? 1 : 0)).current;
  useEffect(() => {
    if (reduced) return;
    Animated.timing(enter, {
      toValue: 1,
      duration: 420,
      delay: Math.min(order, 10) * 60,
      useNativeDriver: true,
    }).start();
  }, [enter, order, reduced]);

  const source = tile.imageUri
    ? { uri: tile.imageUri }
    : tile.fallbackImage ?? null;

  return (
    <Animated.View
      style={{
        opacity: enter,
        transform: [
          {
            translateY: enter.interpolate({
              inputRange: [0, 1],
              outputRange: [40, 0],
            }),
          },
        ],
      }}
    >
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          s.tile,
          { height, backgroundColor: tile.color },
          pressed && s.pressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`${tile.title}. ${tile.subtitle}`}
        testID={`list-tile-${tile.id}`}
      >
        {source ? (
          <Image source={source} style={s.photo} resizeMode="cover" />
        ) : (
          <View style={s.initialsWrap}>
            <AppText variant="display" style={s.initials}>
              {tile.initials}
            </AppText>
          </View>
        )}
        <View style={s.scrim} pointerEvents="none">
          <GradientFill
            colors={[SCRIM, SCRIM]}
            opacities={[0, 0.85]}
            direction="down"
          />
        </View>
        <View style={s.caption}>
          <AppText variant="body" style={s.name} numberOfLines={1}>
            {tile.title}
          </AppText>
          {tile.subtitle ? (
            <AppText variant="caption" style={s.sub} numberOfLines={1}>
              {tile.subtitle}
            </AppText>
          ) : null}
        </View>
        {onToggleSaved ? (
          <Pressable
            onPress={onToggleSaved}
            hitSlop={8}
            style={s.heart}
            accessibilityRole="button"
            accessibilityState={{ selected: !!saved }}
            accessibilityLabel={
              saved
                ? `Remove ${tile.title} from wishlist`
                : `Add ${tile.title} to wishlist`
            }
            testID={`list-heart-${tile.id}`}
          >
            <EventlyIcon
              name={saved ? 'heart' : 'heart-outline'}
              size={18}
              color={saved ? '#ff5a7a' : '#ffffff'}
            />
          </Pressable>
        ) : null}
      </Pressable>
    </Animated.View>
  );
}

interface ListData {
  tiles: ListTile[];
  loading: boolean;
  error: NormalizedApiError | null;
  refetch: () => void;
}

/**
 * The gallery list — every Home "See all" opens it: organizers, packages,
 * popular and nearby events, coupons and your own events.
 *
 * A white page — photo tiles in two staggered columns (the reference's
 * "Connect to people"), your events as their deck, coupons as their cards —
 * under the same header as Your events: back and the
 * title, a search icon that grows into a search bar, and a filter icon that
 * opens the pill sheet. Tiles rise in as they arrive; a round red button
 * brings you back to the top. Which section it shows comes from `kind`.
 */
export function ListScreen() {
  const { params } = useRoute<RouteProp<RootStackParamList, 'List'>>();
  /* Two sources, one view: the Home feed already carries your events and
     coupons; everything else is fetched. Picked once per screen. */
  return params.kind === 'coupons' ||
    params.kind === 'yourEvents' ||
    params.kind === 'bookings' ||
    params.kind === 'occasions' ? (
    <FeedList kind={params.kind} />
  ) : (
    <FetchedList kind={params.kind} />
  );
}

function FetchedList({ kind }: { kind: ListKind }) {
  const { data, loading, error, refetch } = useFetchedTiles(kind);
  return (
    <ListView
      kind={kind}
      data={{ tiles: data ?? [], loading, error, refetch }}
    />
  );
}

function FeedList({
  kind,
}: {
  kind: 'coupons' | 'yourEvents' | 'bookings' | 'occasions';
}) {
  const { data, loading, error, refetch } = useHomeFeed();
  const tiles = !data
    ? []
    : kind === 'coupons'
    ? (mapCoupons(data)?.items ?? []).map(couponTile)
    : kind === 'occasions'
    ? (mapOccasions(data)?.items ?? []).map(occasionTile)
    : kind === 'bookings'
    ? mapBookedEvents(data).map(bookedTile)
    : mapAllEvents(data).map(yourEventTile);
  return <ListView kind={kind} data={{ tiles, loading, error, refetch }} />;
}

function ListView({ kind, data }: { kind: ListKind; data: ListData }) {
  const navigation = useNavigation<Nav>();
  const openEvent = useOpenEvent();
  const wishlist = useWishlist();
  const config = LIST_CONFIG[kind];
  const { loading, error, refetch } = data;
  const all = data.tiles;

  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<ListFilterState>(() =>
    initialFilters(config),
  );
  const [filterOpen, setFilterOpen] = useState(false);
  const [coupon, setCoupon] = useState<CouponOffer | null>(null);
  const tiles = applyListFilters(all, query, config, filters);
  const narrowed = query.trim().length > 0 || filterCount(config, filters) > 0;
  const ctx = { navigation, openEvent, showCoupon: setCoupon };

  /*
   * Each section keeps its own design inside the shared header: your events
   * as the stacked deck (tap → its sheet), coupons as their cards, and the
   * rest as the dark gallery of photo tiles.
   */
  const layout: 'deck' | 'offers' | 'events' | 'gallery' =
    kind === 'yourEvents' || kind === 'bookings'
      ? 'deck'
      : kind === 'coupons'
      ? 'offers'
      : kind === 'eventsNear'
      ? 'events'
      : 'gallery';
  /* Every section sits on the app's white page. */
  const dark = false;

  /* The deck replays its rise-in on every visit, as on Your events. */
  const [enterKey, setEnterKey] = useState(0);
  useFocusEffect(
    useCallback(() => {
      setEnterKey(k => k + 1);
    }, []),
  );
  /* The deck card whose sheet is open, and where it sits (its colour). */
  const [opened, setOpened] = useState<{
    tile: ListTile;
    index: number;
  } | null>(null);
  const deckCard = (tile: ListTile) =>
    tile.booked
      ? bookedDeckCard(tile.booked)
      : tile.event
      ? deckCardFor(tile.event)
      : null;
  const openedCard = opened ? deckCard(opened.tile) : null;
  const sheet = opened?.tile.booked
    ? bookedSheetFor(opened.tile.booked)
    : opened?.tile.event
    ? deckSheetFor(opened.tile.event)
    : null;
  const scroll = useRef<ScrollView>(null);
  const [showFab, setShowFab] = useState(false);
  const fab = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(fab, {
      toValue: showFab ? 1 : 0,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, [fab, showFab]);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const past = e.nativeEvent.contentOffset.y > FAB_AFTER;
    if (past !== showFab) setShowFab(past);
  };

  /* Two columns, filled alternately; the heights cycle so they stagger. */
  const left: Array<{ tile: ListTile; i: number }> = [];
  const right: Array<{ tile: ListTile; i: number }> = [];
  tiles.forEach((tile, i) => (i % 2 === 0 ? left : right).push({ tile, i }));
  const heightFor = (col: 0 | 1, row: number) =>
    TILE_HEIGHTS[col][row % TILE_HEIGHTS[col].length];

  const column = (items: typeof left, col: 0 | 1) => (
    <View style={s.column}>
      {items.map(({ tile, i }, row) => (
        <Tile
          key={tile.id}
          tile={tile}
          height={heightFor(col, row)}
          order={i}
          onPress={() => tile.open(ctx)}
          saved={tile.wishKind ? wishlist.has(tile.wishKind, tile.id) : false}
          onToggleSaved={
            tile.wishKind
              ? () => wishlist.toggle(tile.wishKind!, tile.id)
              : undefined
          }
        />
      ))}
    </View>
  );

  return (
    <SafeAreaView
      style={[s.container, !dark && s.containerLight]}
      edges={['top']}
    >
      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
        backgroundColor={dark ? PAGE : LIGHT_PAGE}
      />
      <SearchFilterHeader
        dark={dark}
        title={config.title}
        onBack={() => navigation.goBack()}
        query={query}
        onQuery={setQuery}
        placeholder={config.placeholder}
        onFilter={() => setFilterOpen(true)}
        filterCount={filterCount(config, filters)}
      />
      {all.length ? (
        <View style={s.count}>
          <EventlyIcon name="creation" size={16} color="#f5c542" />
          <AppText
            variant="bodySmall"
            style={[s.countText, !dark && s.countTextLight]}
          >
            {narrowed
              ? `${tiles.length} of ${all.length} ${config.unit}`
              : `${all.length} ${config.unit}`}
          </AppText>
        </View>
      ) : null}

      <ScrollView
        ref={scroll}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={32}
        refreshControl={
          <RefreshControl
            refreshing={loading && all.length > 0}
            onRefresh={refetch}
            tintColor={INK}
          />
        }
      >
        {loading && all.length === 0 ? (
          /* Placeholders in the grid's own shape while the first page loads. */
          <View style={s.grid}>
            {[0, 1].map(col => (
              <View key={col} style={s.column}>
                {[0, 1, 2].map(row => (
                  <View
                    key={row}
                    style={[
                      s.ghost,
                      !dark && s.ghostLight,
                      { height: heightFor(col as 0 | 1, row) },
                    ]}
                  />
                ))}
              </View>
            ))}
          </View>
        ) : error && all.length === 0 ? (
          <View style={s.message}>
            <AppText variant="body" style={s.messageText}>
              {error.message}
            </AppText>
            <Pressable
              onPress={refetch}
              style={s.retry}
              accessibilityRole="button"
            >
              <AppText variant="bodySmall" style={s.retryText}>
                Try again
              </AppText>
            </Pressable>
          </View>
        ) : tiles.length === 0 ? (
          <View style={s.message}>
            <AppText
              variant="body"
              style={[s.messageText, !dark && s.messageTextLight]}
            >
              {narrowed
                ? 'Nothing matches your search or filters.'
                : config.empty}
            </AppText>
            {narrowed ? (
              <Pressable
                onPress={() => {
                  setQuery('');
                  setFilters(initialFilters(config));
                }}
                style={s.retry}
                accessibilityRole="button"
              >
                <AppText variant="bodySmall" style={s.retryText}>
                  Clear search and filters
                </AppText>
              </Pressable>
            ) : null}
          </View>
        ) : layout === 'deck' ? (
          <View style={s.deck}>
            {tiles.map((tile, index) => {
              const card = deckCard(tile);
              return card ? (
                <DeckCard
                  key={tile.id}
                  card={card}
                  index={index}
                  enterKey={enterKey}
                  onPress={() => setOpened({ tile, index })}
                />
              ) : null;
            })}
          </View>
        ) : layout === 'events' ? (
          /* The same card as Home's "Events near you", full width. */
          <View style={s.events}>
            {tiles.map((tile, index) =>
              tile.card ? (
                <NearEventCard
                  key={tile.id}
                  event={tile.card}
                  index={index}
                  style={s.eventCard}
                  onPress={() => tile.open(ctx)}
                  saved={wishlist.has('events', tile.id)}
                  onToggleSaved={() => wishlist.toggle('events', tile.id)}
                />
              ) : null,
            )}
          </View>
        ) : layout === 'offers' ? (
          <View style={s.offers}>
            {tiles.map(tile =>
              tile.coupon ? (
                <OfferCard
                  key={tile.id}
                  coupon={tile.coupon}
                  onPress={() => setCoupon(tile.coupon!)}
                />
              ) : null,
            )}
          </View>
        ) : (
          <View style={s.grid}>
            {column(left, 0)}
            {column(right, 1)}
          </View>
        )}
      </ScrollView>

      <Animated.View
        style={[
          s.fab,
          {
            opacity: fab,
            transform: [
              {
                scale: fab.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.6, 1],
                }),
              },
            ],
          },
        ]}
        pointerEvents={showFab ? 'auto' : 'none'}
      >
        <Pressable
          onPress={() => scroll.current?.scrollTo({ y: 0, animated: true })}
          style={({ pressed }) => [s.fabButton, pressed && s.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Back to top"
          testID="list-top"
        >
          <EventlyIcon name="arrow-up" size={24} color="#ffffff" />
        </Pressable>
      </Animated.View>

      <OptionSheet
        visible={filterOpen}
        groups={[
          ...config.facets.map(f => ({
            title: f.title,
            options: facetOptions(all, f.key),
            value: filters.facets[f.key] ?? 'any',
            onChange: (v: string) =>
              setFilters(cur => ({
                ...cur,
                facets: { ...cur.facets, [f.key]: v },
              })),
          })),
          ...(config.sorts.length > 1
            ? [
                {
                  title: 'Sort by',
                  options: config.sorts.map(o => ({
                    key: o.key,
                    label: o.label,
                  })),
                  value: filters.sort,
                  onChange: (v: string) =>
                    setFilters(cur => ({ ...cur, sort: v })),
                },
              ]
            : []),
        ]}
        resultLabel={`Show ${tiles.length} ${config.unit}`}
        canReset={filterCount(config, filters) > 0}
        onReset={() => setFilters(initialFilters(config))}
        onClose={() => setFilterOpen(false)}
      />
      <CouponSheet coupon={coupon} onClose={() => setCoupon(null)} />
      <DeckSheet
        card={openedCard}
        index={opened?.index ?? 0}
        chips={sheet?.chips ?? []}
        details={sheet?.details ?? []}
        primary={{
          label: opened?.tile.event?.ctaLabel || 'Open workspace',
          onPress: () => {
            const tile = opened?.tile;
            setOpened(null);
            tile?.open(ctx);
          },
        }}
        onClose={() => setOpened(null)}
      />
    </SafeAreaView>
  );
}

export default ListScreen;
