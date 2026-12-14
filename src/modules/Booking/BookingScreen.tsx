import { useCallback, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  EventlyIcon,
  AppText,
  FadeInUp,
  GradientFill,
} from '../../Components';
import { colors } from '../../theme';
import type { RootStackParamList } from '../../navigation/types';
import { BOOKING_ACCENT, BOOKING_COPY as COPY } from './constants';
import { useBookingContainer } from './container';
import {
  StackedEventCard,
  bookingCountdown,
  bookingDeckCard,
} from './sections/StackedEventCard';
import { EventTicketsSection } from './sections/EventTicketsSection';
import { WhatNext } from './sections/WhatNext';
import { useMyTickets } from '../PublicEvents/hooks';
import { EventTabs } from './sections/EventTabs';
import { JumpToGrid } from './sections/JumpToGrid';
import { bookingStateStyles as st, styles } from './styles';
import type { BookingItem, JumpKey } from './types';
import { useScrollTopOnBlur } from '../../hooks/useScrollTopOnBlur';
import {
  DEFAULT_DECK_FILTERS,
  DeckSheet,
  OptionSheet,
  SORT_OPTIONS,
  SearchFilterHeader,
  applyDeckFilters,
  deckFilterCount,
  occasionOptions,
  type DeckFilters,
  type DeckSort,
} from '../../Components';

type EventsNavigationProp = NativeStackNavigationProp<RootStackParamList>;

/** Planned events' colour: violet, beside the tickets' coral. */
const PLANNED_GRADIENT: [string, string] = ['#a084ff', '#5a35e0'];
/** Event tickets' colour, for its tab. */
const TICKETS_TAB_GRADIENT: [string, string] = ['#ff8a5c', '#e8433a'];

/**
 * The customer's bookings — their own events, and the public-event tickets
 * they hold.
 *
 * A tab on the bottom bar (`BookingsTab`) and registered nowhere else, so
 * there is one copy of it; Profile's "Bookings" switches to that tab.
 *
 * Active and Past are split because the two are read for different reasons —
 * one is a to-do list, the other a record — and both pills are always shown so
 * that a customer whose only event has finished can find out where it went.
 */
export function BookingScreen() {
  /* Leaving the tab puts it back at the top for next time. */
  const scrollRef = useScrollTopOnBlur();
  /* The card whose sheet is open, and where it sits in the deck (its colour). */
  const [opened, setOpened] = useState<{
    item: BookingItem;
    index: number;
  } | null>(null);
  /* Bumped on every visit (and tab switch), so the deck replays its entrance. */
  const [enterKey, setEnterKey] = useState(0);
  useFocusEffect(
    useCallback(() => {
      setEnterKey(k => k + 1);
    }, []),
  );
  const navigation = useNavigation<EventsNavigationProp>();

  const {
    active,
    past,
    tab,
    setTab,
    visible,
    focus,
    tiles,
    items,
    isLoading,
    isError,
    errorMessage,
    refetch,
  } = useBookingContainer();

  const openWorkspace = (item: BookingItem) =>
    navigation.navigate('Workspace', {
      bookingId: item.id,
      workspaceName: item.title,
    });

  /** Each tile goes to the screen that owns the thing it counts. */
  const jump = (key: JumpKey) => {
    if (!focus) return;
    const organizerName = focus.organizerName ?? undefined;
    if (key === 'payments') {
      navigation.navigate('Workspace', {
        bookingId: focus.id,
        workspaceName: focus.title,
      });
    } else if (key === 'invitation') {
      navigation.navigate('Invitations', {
        bookingId: focus.id,
        organizerName,
      });
    } else if (key === 'ideas') {
      navigation.navigate('IdeaBoard', { bookingId: focus.id, organizerName });
    } else {
      // The plan wizard's budget step — the only budget guidance that exists.
      navigation.navigate('Main', { screen: 'Plan' });
    }
  };

  /* Search and filters for the planned events deck. */
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<DeckFilters>(DEFAULT_DECK_FILTERS);
  const [filterOpen, setFilterOpen] = useState(false);
  const shown = applyDeckFilters(visible, query, filters, {
    occasion: i => i.occasion,
    text: i =>
      [
        i.title,
        i.occasion,
        i.location,
        i.ref,
        i.organizerName ?? '',
        i.statusLabel,
      ].join(' '),
    days: i => i.daysToGo,
  });

  /* Back to where the customer came from — another tab, or Home. */
  const goBack = () =>
    navigation.canGoBack()
      ? navigation.goBack()
      : navigation.navigate('Main', { screen: 'Home' });
  const header = (
    <SearchFilterHeader
      title="Bookings"
      onBack={goBack}
      query={query}
      onQuery={setQuery}
      placeholder="Search your events"
      onFilter={() => setFilterOpen(true)}
      filterCount={deckFilterCount(filters)}
    />
  );

  /* Tickets bought for public events, still ahead — they are bookings too. */
  const myTickets = useMyTickets('all');
  /* Which of the two kinds of booking is showing, when there are both. */
  const [section, setSection] = useState<'tickets' | 'planned'>('tickets');
  const tickets = (myTickets.data ?? []).filter(
    t => t.state === 'upcoming' || t.state === 'checked_in',
  );
  const allTickets = (
    <FadeInUp>
      <EventTicketsSection
        tickets={tickets}
        limit={tickets.length}
        showHead={false}
        onOpen={t =>
          navigation.navigate('DigitalTicket', { ticketId: t.ticketId })
        }
        onSeeAll={() => navigation.navigate('MyTickets')}
        onDetails={t =>
          navigation.navigate('PublicEventDetail', { eventId: t.eventId })
        }
      />
    </FadeInUp>
  );
  const refreshAll = () => {
    refetch();
    myTickets.refetch();
  };

  if (isLoading && items.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {header}
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={BOOKING_ACCENT} />
          <AppText variant="body" style={styles.loadingText}>
            {COPY.loading}
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  if (isError && items.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {header}
        <View style={styles.centered}>
          <AppText variant="h2" style={styles.emptyTitle}>
            {COPY.errorTitle}
          </AppText>
          <AppText variant="body" style={styles.errorText}>
            {errorMessage ?? 'Something went wrong.'}
          </AppText>
          <TouchableOpacity
            style={styles.retryButton}
            activeOpacity={0.8}
            onPress={refetch}
            accessibilityRole="button"
          >
            <EventlyIcon name="refresh" size={16} color={BOOKING_ACCENT} />
            <AppText variant="caption" style={styles.retryText}>
              {COPY.retry}
            </AppText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const planEvent = () => navigation.navigate('Main', { screen: 'Plan' });
  const exploreEvents = () => navigation.navigate('Main', { screen: 'Events' });

  // No planned events of their own.
  if (items.length === 0) {
    /*
     * Nothing booked at all: one screen-sized message, and both ways forward —
     * a ticket to somebody's event, or a celebration of their own.
     */
    if (tickets.length === 0 && !myTickets.loading) {
      return (
        <SafeAreaView style={styles.container} edges={['top']}>
          {header}
          <View style={st.empty}>
            <View style={st.emptyIcon}>
              <GradientFill colors={PLANNED_GRADIENT} direction="diagonal" />
              <EventlyIcon name="calendar-heart" size={30} color="#ffffff" />
            </View>
            <AppText variant="h2" style={styles.emptyTitle}>
              No bookings yet
            </AppText>
            <AppText variant="body" style={styles.emptySubtitle}>
              Book tickets to an event, or plan your own celebration with an
              organizer. Everything you book shows up here.
            </AppText>
            <View style={st.emptyActions}>
              <TouchableOpacity
                style={st.primary}
                activeOpacity={0.85}
                onPress={exploreEvents}
                accessibilityRole="button"
              >
                <GradientFill
                  colors={['#ff8a5c', '#e8433a']}
                  direction="across"
                />
                <EventlyIcon
                  name="ticket-confirmation-outline"
                  size={18}
                  color={colors.onPrimary}
                />
                <AppText variant="h3" style={st.primaryText}>
                  Explore events
                </AppText>
              </TouchableOpacity>
              <TouchableOpacity
                style={st.secondary}
                activeOpacity={0.85}
                onPress={planEvent}
                accessibilityRole="button"
                accessibilityLabel={COPY.emptyCta}
              >
                <EventlyIcon
                  name="calendar-plus"
                  size={18}
                  color={BOOKING_ACCENT}
                />
                <AppText variant="h3" style={st.secondaryText}>
                  {COPY.emptyCta}
                </AppText>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      );
    }

    /* Tickets, and nothing planned: just the tickets. A Planned Events
       heading over nothing is a section that need not exist. */
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {header}
        <ScrollView
          ref={scrollRef as never}
          contentContainerStyle={st.scroll}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refreshAll} />
          }
        >
          {allTickets}
          <WhatNext onEvents={exploreEvents} onPlan={planEvent} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  const emptyForTab = tab === 'active' ? 'emptyActive' : 'emptyPast';

  const hasTickets = tickets.length > 0;
  const showTickets = hasTickets && section === 'tickets';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {header}
      {/* Two kinds of booking, two tabs — shown only when both have something
          in them. */}
      {hasTickets ? (
        <View style={st.segTabs} accessibilityRole="tablist">
          {(
            [
              {
                key: 'tickets',
                label: 'Event Tickets',
                count: tickets.length,
                icon: 'ticket-confirmation',
                gradient: TICKETS_TAB_GRADIENT,
              },
              {
                key: 'planned',
                label: 'Planned Events',
                count: items.length,
                icon: 'calendar-heart',
                gradient: PLANNED_GRADIENT,
              },
            ] as const
          ).map(t => {
            const on = section === t.key;
            return (
              <TouchableOpacity
                key={t.key}
                style={st.segTab}
                onPress={() => setSection(t.key)}
                accessibilityRole="tab"
                accessibilityState={{ selected: on }}
              >
                {on ? (
                  <GradientFill colors={t.gradient} direction="across" />
                ) : null}
                <EventlyIcon
                  name={t.icon}
                  size={15}
                  color={on ? '#ffffff' : t.gradient[1]}
                />
                <AppText
                  variant="label"
                  style={[st.segText, on && st.segTextOn]}
                  numberOfLines={1}
                >
                  {t.label}
                </AppText>
                <View style={[st.segCount, on && st.segCountOn]}>
                  <AppText
                    variant="label"
                    style={[st.segCountText, on && st.segCountTextOn]}
                  >
                    {t.count}
                  </AppText>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      ) : null}

      {showTickets ? (
        <ScrollView
          ref={scrollRef as never}
          contentContainerStyle={st.scroll}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refreshAll} />
          }
        >
          {allTickets}
          <WhatNext onEvents={exploreEvents} onPlan={planEvent} />
        </ScrollView>
      ) : (
        <FlatList
          ref={scrollRef as never}
          ListHeaderComponent={
            /* Out to the screen edges, as they sat before they moved into the
             list: the list's own side padding is for the cards below. */
            <View style={styles.listBleed}>
              <EventTabs
                value={tab}
                onChange={next => {
                  setTab(next);
                  setEnterKey(k => k + 1);
                }}
                counts={{ active: active.length, past: past.length }}
              />
            </View>
          }
          data={shown}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refreshAll} />
          }
          /* A deck: each card tucks under the next, and the deck rises in
             from the bottom each time the screen opens (see StackedEventCard). */
          renderItem={({ item, index }) => (
            <StackedEventCard
              item={item}
              index={index}
              enterKey={enterKey}
              onPress={() => setOpened({ item, index })}
            />
          )}
          /* Overlapping cells: keep every cell mounted so the deck is whole. */
          removeClippedSubviews={false}
          ListEmptyComponent={
            <View style={styles.emptyPanel}>
              <AppText variant="h2" style={styles.emptyTitle}>
                {emptyForTab === 'emptyActive'
                  ? COPY.emptyActiveTitle
                  : COPY.emptyPastTitle}
              </AppText>
              <AppText variant="body" style={styles.emptySubtitle}>
                {emptyForTab === 'emptyActive'
                  ? COPY.emptyActiveBody
                  : COPY.emptyPastBody}
              </AppText>
            </View>
          }
          /* The tiles act on one event — the soonest active one — so they belong
           with the list that contains it, not over a page of finished events. */
          ListFooterComponent={
            <>
              {tab === 'active' && focus ? (
                <JumpToGrid tiles={tiles} onPress={jump} />
              ) : null}
              {/* Out to the screen edges: the cards carry their own inset. */}
              <View style={styles.listBleed}>
                <WhatNext onEvents={exploreEvents} onPlan={planEvent} />
              </View>
            </>
          }
        />
      )}
      <OptionSheet
        visible={filterOpen}
        groups={[
          {
            title: 'Occasion',
            options: occasionOptions(visible.map(v => v.occasion)),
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
        resultLabel={`Show ${shown.length} ${
          shown.length === 1 ? 'event' : 'events'
        }`}
        canReset={deckFilterCount(filters) > 0}
        onReset={() => setFilters(DEFAULT_DECK_FILTERS)}
        onClose={() => setFilterOpen(false)}
      />
      <DeckSheet
        card={opened ? bookingDeckCard(opened.item) : null}
        index={opened?.index ?? 0}
        chips={
          opened ? [bookingCountdown(opened.item), opened.item.statusPill] : []
        }
        details={
          opened
            ? [
                { label: 'Booking', value: opened.item.ref },
                { label: 'Date', value: opened.item.eventDateLabel },
                { label: 'Place', value: opened.item.location },
                {
                  label: 'Organizer',
                  value: opened.item.organizerName ?? COPY.organizerTbd,
                },
                {
                  label: 'Payment',
                  value: [opened.item.paymentLabel, opened.item.paidLabel]
                    .filter(Boolean)
                    .join(' · '),
                },
                { label: 'Next', value: opened.item.nextStep },
              ]
            : []
        }
        primary={{
          label: COPY.open,
          onPress: () => {
            const item = opened?.item;
            setOpened(null);
            if (item) openWorkspace(item);
          },
        }}
        onClose={() => setOpened(null)}
      />
    </SafeAreaView>
  );
}

export default BookingScreen;
