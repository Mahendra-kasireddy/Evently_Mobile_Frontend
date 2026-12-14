import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
  type RouteProp,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, AppText, EventlyIcon } from '../../Components';
import type { RootStackParamList } from '../../navigation/types';
import { useAsync } from '../../hooks/useAsync';
import { useOpenEvent } from '../Home/useOpenEvent';
import { eventTile, organizerTile, packageTile } from '../ListScreen/sources';
import type { ListTile } from '../ListScreen/types';
import { NearEventCard } from '../PublicEvents/sections/NearEventCard';
import { fetchWishlist } from './services';
import { useWishlist } from './store';
import { WISH_PINK, styles as s } from './styles';
import { WISHLIST_KINDS, type WishlistKind } from './types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const TAB_LABEL: Record<WishlistKind, string> = {
  organizers: 'Organizers',
  packages: 'Packages',
  events: 'Events',
};

/** Each tab's empty state, and where its button takes you to find some. */
const EMPTY: Record<
  WishlistKind,
  {
    title: string;
    text: string;
    cta: string;
    list: 'organizers' | 'packages' | 'eventsNear';
  }
> = {
  organizers: {
    title: 'No saved organizers yet',
    text: 'Tap the heart on an organizer to keep them here and compare later.',
    cta: 'Browse organizers',
    list: 'organizers',
  },
  packages: {
    title: 'No saved packages yet',
    text: 'Tap the heart on a package to keep it here for when you plan.',
    cta: 'Browse packages',
    list: 'packages',
  },
  events: {
    title: 'No saved events yet',
    text: 'Tap the heart on an event to keep it here and book when you are ready.',
    cta: 'Browse events',
    list: 'eventsNear',
  },
};

/** One saved organizer or package: photo, heart, name and a line. */
function SavedCard({
  tile,
  onPress,
  onRemove,
}: {
  tile: ListTile;
  onPress: () => void;
  onRemove: () => void;
}) {
  const source = tile.imageUri
    ? { uri: tile.imageUri }
    : tile.fallbackImage ?? null;
  return (
    <Pressable
      style={({ pressed }) => [s.card, pressed && s.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${tile.title}. ${tile.subtitle}`}
      testID={`wishlist-card-${tile.id}`}
    >
      <View style={[s.photoBox, { backgroundColor: tile.color }]}>
        {source ? (
          <Image source={source} style={s.photo} resizeMode="cover" />
        ) : (
          <AppText variant="h1" style={s.initials}>
            {tile.initials}
          </AppText>
        )}
        <Pressable
          style={s.heart}
          onPress={onRemove}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${tile.title} from wishlist`}
          testID={`wishlist-remove-${tile.id}`}
        >
          <EventlyIcon name="heart" size={18} color={WISH_PINK} />
        </Pressable>
      </View>
      <AppText variant="body" style={s.cardTitle} numberOfLines={1}>
        {tile.title}
      </AppText>
      {tile.subtitle ? (
        <AppText variant="caption" style={s.cardSub} numberOfLines={1}>
          {tile.subtitle}
        </AppText>
      ) : null}
    </Pressable>
  );
}

/**
 * The wishlist: the organizers, packages and public events the customer kept
 * with a heart anywhere in the app.
 *
 * Read from the server's live documents, so a card shows today's name and
 * price. A heart taken off here — or anywhere else — leaves the list at once
 * through the shared wishlist store, and the list refetches when you come
 * back to it after saving something new.
 */
export function WishlistScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<RouteProp<RootStackParamList, 'Wishlist'>>();
  const openEvent = useOpenEvent();
  const wishlist = useWishlist();
  const [tab, setTab] = useState<WishlistKind>(
    route.params?.tab ?? 'organizers',
  );
  const { data, loading, error, refetch } = useAsync(fetchWishlist, []);

  /* Something saved elsewhere since the last fetch: fetch again on return. */
  const fetchedAt = useRef(wishlist.version);
  useFocusEffect(
    useCallback(() => {
      if (wishlist.version !== fetchedAt.current) {
        fetchedAt.current = wishlist.version;
        refetch();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [wishlist.version]),
  );

  const ctx = useMemo(
    () => ({ navigation, openEvent, showCoupon: () => undefined }),
    [navigation, openEvent],
  );

  /* The fetched cards, minus anything un-hearted since (in this screen or
     elsewhere), so a removal is instant. Once the ids have loaded, they are
     the truth for what is still saved. */
  const keep = (kind: WishlistKind, id: string) =>
    wishlist.loaded ? wishlist.has(kind, id) : true;
  const organizers = (data?.organizers ?? [])
    .filter(o => keep('organizers', o.id))
    .map((o, i) => organizerTile(o, i));
  const packages = (data?.packages ?? [])
    .filter(p => keep('packages', p.id))
    .map((p, i) => packageTile(p, i));
  const events = (data?.events ?? []).filter(e => keep('events', e.id));

  const counts: Record<WishlistKind, number> = {
    organizers: organizers.length,
    packages: packages.length,
    events: events.length,
  };

  const firstLoad = loading && !data;
  const empty = EMPTY[tab];

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <AppHeader title="Wishlist" onBackPress={() => navigation.goBack()} />

      <View style={s.tabs} accessibilityRole="tablist">
        {WISHLIST_KINDS.map(kind => {
          const on = kind === tab;
          return (
            <Pressable
              key={kind}
              style={s.tab}
              onPress={() => setTab(kind)}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              accessibilityLabel={`${TAB_LABEL[kind]}, ${counts[kind]}`}
              testID={`wishlist-tab-${kind}`}
            >
              <View style={s.tabRow}>
                <AppText
                  variant="bodySmall"
                  style={[s.tabText, on && s.tabTextOn]}
                >
                  {TAB_LABEL[kind]}
                </AppText>
                {data ? (
                  <View style={[s.tabCount, on && s.tabCountOn]}>
                    <AppText
                      variant="label"
                      style={[s.tabCountText, on && s.tabCountTextOn]}
                    >
                      {counts[kind]}
                    </AppText>
                  </View>
                ) : null}
              </View>
              {on ? <View style={s.underline} /> : null}
            </Pressable>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading && !!data}
            onRefresh={refetch}
            tintColor={WISH_PINK}
          />
        }
      >
        {firstLoad ? (
          <View style={s.message}>
            <ActivityIndicator color={WISH_PINK} />
          </View>
        ) : error && !data ? (
          <View style={s.message}>
            <AppText variant="body" style={s.messageText}>
              {error.message || 'We couldn’t load your wishlist.'}
            </AppText>
            <Pressable
              style={s.action}
              onPress={refetch}
              accessibilityRole="button"
            >
              <AppText variant="bodySmall" style={s.actionText}>
                Try again
              </AppText>
            </Pressable>
          </View>
        ) : counts[tab] === 0 ? (
          <View style={s.message} testID={`wishlist-empty-${tab}`}>
            <View style={s.messageIcon}>
              <EventlyIcon name="heart-outline" size={32} color={WISH_PINK} />
            </View>
            <AppText variant="h3" style={s.messageTitle}>
              {empty.title}
            </AppText>
            <AppText variant="bodySmall" style={s.messageText}>
              {empty.text}
            </AppText>
            <Pressable
              style={s.action}
              onPress={() => navigation.navigate('List', { kind: empty.list })}
              accessibilityRole="button"
            >
              <AppText variant="bodySmall" style={s.actionText}>
                {empty.cta}
              </AppText>
            </Pressable>
          </View>
        ) : tab === 'events' ? (
          <View style={s.events}>
            {events.map((event, index) => (
              <NearEventCard
                key={event.id}
                event={event}
                index={index}
                style={s.eventCard}
                onPress={() => eventTile(event).open(ctx)}
                saved
                onToggleSaved={() => wishlist.toggle('events', event.id)}
              />
            ))}
          </View>
        ) : (
          <View style={s.grid}>
            {(tab === 'organizers' ? organizers : packages).map(tile => (
              <SavedCard
                key={tile.id}
                tile={tile}
                onPress={() => tile.open(ctx)}
                onRemove={() => wishlist.toggle(tab, tile.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

export default WishlistScreen;
