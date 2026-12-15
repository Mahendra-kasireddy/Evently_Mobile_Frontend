import { useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import type { CompositeNavigationProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlatList, RefreshControl, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, FadeInUp, ThinkingOrbs } from '../../Components';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../../navigation/types';
import type {
  BookedEventViewModel,
  CouponOffer,
  CurrentEventViewModel,
  HeroDraft,
} from './types';
import { NameGateSheet } from '../NameCapture';
import { OTHER_EVENTS_ON_HOME, SECTION_TONE_GRADIENT } from './constants';
import { HOME_ACCENT, HOME_ORB_COLORS } from './design';
import { useOpenWithOrganizer } from '../Chat';
import { useHomeContainer } from './container';
import { useOpenEvent } from './useOpenEvent';
import { CalendarSheet, todayIso } from '../../Components';
import { GuestsSheet, RangeSheet } from '../Pickers';
import { usePlanScreenData } from '../Plan/hooks';
import { Banner } from './sections/Banner';
import { BookedEventCard } from './sections/BookedEventCard';
import { OtherEventsCarousel } from './sections/OtherEventsCarousel';
import { EventHero } from './sections/EventHero';
import { HomeHeroPhoto } from './sections/HomeHeroPhoto';
import { HomeHeader } from './sections/HomeHeader';
import { OccasionGrid } from './sections/OccasionGrid';
import { Offers } from './sections/Offers';
import { CouponSheet } from './sections/CouponSheet';
import { Packages } from './sections/Packages';
import { SectionHead } from './sections/SectionHead';
import { EventsNearYou } from '../PublicEvents/sections/EventsNearYou';
import { FeaturedEvents } from '../PublicEvents/sections/FeaturedEvents';
import { LiveStreams } from '../PublicEvents/sections/LiveStreams';
import { LIVE_STREAMS_COPY } from '../PublicEvents/constants';
import { PUBLIC_EVENTS_COPY } from '../PublicEvents/constants';
import { TopOrganizers } from './sections/TopOrganizers';
import { TopOrganizersRow } from '../TopOrganizers';
import { TrustStrip } from './sections/TrustStrip';
import {
  bookedEventStyles as bookedRowStyles,
  sectionStyles,
  styles,
} from './styles';
import { useScrollTopOnBlur } from '../../hooks/useScrollTopOnBlur';
import { useWishlist } from '../Wishlist/store';

type HomeNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

/** Renders whatever sections the container provides. No fetching, no mapping here. */
/** The Live Stream heading's badge: broadcast red. */
const LIVE_TONE: readonly [string, string] = ['#ff6b7d', '#d93b3b'];

export function HomeScreen() {
  /* Leaving the tab puts it back at the top for next time. */
  const scrollRef = useScrollTopOnBlur();
  const navigation = useNavigation<HomeNavigationProp>();
  /* The coupon whose terms are open, or null. Local because it is a reading
     state, not something the feed needs to know about. */
  const [openCoupon, setOpenCoupon] = useState<CouponOffer | null>(null);
  const openThread = useOpenWithOrganizer();

  /**
   * Opens the thread with the organizer running this booking.
   *
   * The conversation is created on first contact server-side and the same one
   * comes back on every later tap, so this cannot make a second thread — and
   * navigation waits for the id rather than guessing one.
   */
  const messageOrganizer = useCallback(
    (organizerId: string, withName: string) => {
      if (openThread.loading) return;
      openThread
        .execute(organizerId)
        .then(conversation =>
          navigation.navigate('Conversation', {
            conversationId: conversation.id,
            withName,
          }),
        )
        .catch(() => {
          // The failure is already captured in openThread.error; a booked
          // customer tapping again is a better outcome than an alert.
        });
    },
    [navigation, openThread],
  );
  const {
    banner,
    bookedEvents,
    currentEvent,
    otherEvents,
    occasions,
    offers,
    packages,
    savedPackageIds,
    coordinates,
    toggleSavedPackage,
    heroDraft,
    shareBudget,
    budget,
    toggleShareBudget,
    setHeroField,
    submitHeroDraft,
    location,
    isRequestingQuotes,
    quotesRequested,
    quotesErrorMessage,
    resetQuotesRequest,
    topOrganizers,
    header,
    isLoading,
    isError,
    errorMessage,
    refetch,
  } = useHomeContainer();

  /*
   * Home shows at most three of the other events. It is a display cap, not a
   * filter: the count on the link is the real total, and the Events tab holds
   * all of them.
   */
  /*
   * Which sheet is up. Occasion and Where are screens rather than sheets —
   * both lists need a search field, and a sheet with the keyboard over it
   * leaves about four rows visible.
   */
  const [openSheet, setOpenSheet] = useState<
    'when' | 'guests' | 'budget' | null
  >(null);

  /* The Plan wizard's own bands, so a budget chosen here and one chosen there
     are the same set — organizers filter on these, and two client-side lists
     would drift. */
  const { data: planScreen } = usePlanScreenData();
  const budgetOptions = planScreen?.budgetOptions ?? [];

  const editField = (field: keyof HeroDraft) => {
    if (field === 'occasion') return navigation.navigate('OccasionPicker');
    if (field === 'where') return navigation.navigate('AreaPicker');
    return setOpenSheet(field);
  };

  const visibleOtherEvents = otherEvents.slice(0, OTHER_EVENTS_ON_HOME);

  const hasAnyContent = Boolean(
    bookedEvents.length > 0 ||
      currentEvent ||
      occasions ||
      offers ||
      packages ||
      topOrganizers,
  );

  const wishlist = useWishlist();
  const headerProps = {
    /* Where events, organizers and prices are for — the delivery-app way:
       the city big, the state under it. */
    locationTitle: location?.title ?? '',
    locationSubtitle: location?.subtitle ?? '',
    locating: location?.locating ?? false,
    unreadCount: header.unreadCount,
    onPressLocation: () => navigation.navigate('Location'),
    onPressNotifications: () => navigation.navigate('Notification'),
    /* The same place the search field used to open. */
    onPressSearch: () => navigation.navigate('Search'),
    onPressWishlist: () => navigation.navigate('Wishlist'),
    wishlistCount: wishlist.count,
  };

  /**
   * Whether this event is still a brief the customer owns outright.
   *
   * A quote request, before anybody's quote was accepted. Everything else —
   * an accepted quote, a created booking, an event under way — has an
   * organizer on the other side of it, and editing the brief under them would
   * change what somebody has already been paid an advance to deliver.
   */
  const isBriefEditable = (event: CurrentEventViewModel) =>
    event.source === 'quote' &&
    (event.stage === 'submitted' || event.stage === 'quotes_received');

  const renderBooked = (booking: BookedEventViewModel, inRow = false) => (
    <BookedEventCard
      key={booking.id}
      data={booking}
      inRow={inRow}
      photoUrl={
        occasions?.items.find(
          tile =>
            tile.label.toLowerCase() === booking.title.toLowerCase() ||
            tile.id.toLowerCase() === booking.title.toLowerCase(),
        )?.photoUrl ?? ''
      }
      onPress={() =>
        navigation.navigate('Workspace', {
          bookingId: booking.id,
          workspaceName: booking.title,
        })
      }
      /* Offered only when there is an organizer to message. A booking with
         none — older rows — gets no button rather than one that fails on
         tap. */
      onMessageOrganizer={
        booking.organizerId
          ? () => messageOrganizer(booking.organizerId, booking.organizerName)
          : undefined
      }
    />
  );

  const openEvent = useOpenEvent();
  const handlePressHeroCta = openEvent;

  /**
   * Every way into a request that is not the main button: the "see all quotes
   * & your brief" link, and tapping one organizer's reply.
   *
   * These always open the list, even where the button would go straight to the
   * side-by-side. The button's job is to carry the customer to the next
   * decision; the link's job is the one it names — all of the quotes, and the
   * brief they answer. A link reading "see all quotes" that opens two of them
   * is a link that lied.
   */
  const openRequest = useCallback(
    (event: CurrentEventViewModel) => {
      if (event.source !== 'quote') return openEvent(event);
      return navigation.navigate('CompareQuotes', {
        requestId: event.refId,
        title: event.title,
      });
    },
    [navigation, openEvent],
  );

  /**
   * One event's hero.
   *
   * Written once and used for the leading event and for every other live one,
   * so a second event is presented with the same weight as the first rather
   * than as a footnote.
   */
  const renderHero = (event: CurrentEventViewModel) => (
    <EventHero
      key={`${event.source}:${event.refId}`}
      event={event}
      ctaLabel={event.ctaLabel}
      onPressCta={() => handlePressHeroCta(event)}
      onPressDetails={() => openRequest(event)}
      /* Tapping one reply opens the list rather than that quote alone — the
         decision is between them, not about one. */
      onPressQuote={
        event.source === 'quote' ? () => openRequest(event) : undefined
      }
    />
  );

  /*
   * The name prompt, mounted once for all three states below.
   *
   * It used to be rendered inside each of them, so a reload went: the
   * loading state's copy opened the sheet, the feed arrived, that copy was
   * torn down mid-slide, and a second one mounted in the loaded state. On
   * iOS, removing a Modal while it is still presenting leaves its invisible
   * layer over the screen — the sheet "closed by itself" and Home stopped
   * scrolling. As a keyed sibling inside one wrapper it survives every change
   * of state beside it.
   */
  const withNameGate = (screen: ReactNode) => (
    <View style={styles.root}>
      {screen}
      <NameGateSheet key="name-gate" onNameSaved={refetch} />
    </View>
  );

  if (isLoading && !hasAnyContent) {
    return withNameGate(
      <SafeAreaView style={styles.container} edges={['top']}>
        <HomeHeader {...headerProps} />
        {/* A real wait — the feed is on its way — so the thinking orbs,
            not a spinner: the one loading state a customer sees most. */}
        <View style={styles.centered}>
          <ThinkingOrbs
            size={72}
            colors={HOME_ORB_COLORS}
            label="Loading your home"
          />
          <AppText variant="h2" style={styles.loadingTitle}>
            Setting the stage
          </AppText>
          <AppText variant="body" style={styles.loadingText}>
            Loading your home…
          </AppText>
        </View>
      </SafeAreaView>,
    );
  }

  if (isError && !hasAnyContent) {
    return withNameGate(
      <SafeAreaView style={styles.container} edges={['top']}>
        <HomeHeader {...headerProps} />
        <View style={styles.centered}>
          <AppText variant="caption" style={styles.errorText}>
            {errorMessage ?? 'Something went wrong.'}
          </AppText>
        </View>
      </SafeAreaView>,
    );
  }

  return withNameGate(
    /*
     * No top safe-area edge here, deliberately: the hero photograph runs under
     * the status bar, and insetting the screen would draw a canvas-coloured
     * strip above the picture. The inset is applied inside HomeHeroPhoto, as
     * padding on the controls rather than on the image.
     */
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef as never}
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={refetch}
            tintColor={HOME_ACCENT.marigold}
            colors={[HOME_ACCENT.saffron, HOME_ACCENT.rose]}
          />
        }
      >
        <HomeHeroPhoto displayName={header.displayName}>
          <HomeHeader {...headerProps} onPhoto />
        </HomeHeroPhoto>

        {/*
          Everything below the photograph sits on one opaque sheet, lifted over
          the picture's bottom edge.

          One sheet rather than a lifted first card: the photo is the scroll
          view's own backdrop, so anything that is not covered lets it through
          — which is how it reappeared between the form and the booked card,
          hundreds of points below where it belongs. The sheet is what makes
          "the picture is at the top" true rather than nearly true.
        */}
        <View style={styles.sheet}>
          {/*
          "Your brief" — the four fields a brief needs, and the button that
          sends it. Always the first thing on the sheet, above the booked card
          and "Other events", for new and returning customers alike.

          Always shown, whatever else the customer has. It was gated on having
          no live event, which sounded reasonable and meant that anyone with a
          request in flight — most people who use the app twice — never saw it
          again. Planning a second event is the thing Home is for.
        */}
          {banner ? (
            <Banner
              heroDraft={heroDraft}
              onEditField={editField}
              onPickDate={iso => setHeroField('when', iso)}
              shareBudget={shareBudget}
              budget={budget}
              onToggleBudget={toggleShareBudget}
              onPressBudgetRange={() => setOpenSheet('budget')}
              /* Sent → straight to the request: the brief, and the quotes
                 as they arrive. Not a banner that leaves the customer on a
                 form they have already filled in. */
              onSubmit={() =>
                submitHeroDraft().then(requestId => {
                  if (!requestId) return;
                  navigation.navigate('CompareQuotes', {
                    requestId,
                    title: heroDraft.occasion || undefined,
                    justSent: true,
                  });
                })
              }
              isSubmitting={isRequestingQuotes}
              quotesRequested={quotesRequested}
              quotesErrorMessage={quotesErrorMessage}
              onEditAgain={resetQuotesRequest}
            />
          ) : null}
          {/*
          The customer's own event first — quotes to compare, an advance to
          pay, a day coming up. It is the reason a returning customer opened
          the app, and the step that earns: it used to sit under the form, the
          occasions and three sections of public events. Absent for a customer
          with nothing in flight, so a new customer still opens on the form.
        */}
          {/*
          The booked card replaces the hero for the booking itself — the two are
          two renderings of one event, and stacking them would summarise it
          twice. Any OTHER live event follows below on its own hero: a customer
          with a confirmed booking in December and a brief still collecting
          quotes for September has two events, and Home showed only the first.
        */}
          {bookedEvents.length ? (
            /* "Your bookings": what is booked and confirmed, ahead of every
               plan still in the making. See all lists only the bookings. */
            <View style={sectionStyles.headSpacing}>
              <SectionHead
                title="Your bookings"
                tone={SECTION_TONE_GRADIENT.packages}
                icon="calendar-check"
                actionLabel="See all"
                testID="see-all-bookings"
                onPressAction={() =>
                  navigation.navigate('List', { kind: 'bookings' })
                }
              />
            </View>
          ) : null}
          {bookedEvents.length === 1 ? (
            renderBooked(bookedEvents[0])
          ) : bookedEvents.length > 1 ? (
            /*
             * Two bookings and up, side by side.
             *
             * Stacked, a second confirmed booking pushed everything else on Home
             * a full card down; demoted to a row it read like a draft. A swipe
             * keeps both of them the same size as each other and costs the page
             * the height of one.
             */
            <FlatList
              style={bookedRowStyles.row}
              contentContainerStyle={bookedRowStyles.rowContent}
              data={bookedEvents}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => renderBooked(item, true)}
            />
          ) : currentEvent ? (
            renderHero(currentEvent)
          ) : null}

          {/*
          Every other live event, as a swipeable banner carousel.

          One card tall however many there are, with dots for the rest. Three
          of them, then "See all" — the Events list is the full set.
        */}
          {visibleOtherEvents.length ? (
            <FadeInUp delay={180} style={sectionStyles.block}>
              {/*
              "See all", always — the same head every other section on Home
              uses.

              It used to appear only once there were more events than the
              three shown, and count them: "See all 11". So a customer with
              exactly three had no link at all, and the one thing the section
              could not do was take them to the full list. It opens the
              events list now rather than the Events tab, which is the
              screen this section is a preview of.
            */}
              <SectionHead
                title="Other events"
                tone={SECTION_TONE_GRADIENT.events}
                icon="calendar-heart"
                actionLabel="See all"
                testID="see-all-events"
                onPressAction={() =>
                  navigation.navigate('List', { kind: 'yourEvents' })
                }
              />

              <OtherEventsCarousel
                events={visibleOtherEvents}
                occasionTiles={occasions?.items ?? []}
                onOpen={openEvent}
                /* Only a brief nobody has been hired off yet: past acceptance
                 there is a booking, and changing the terms is a conversation
                 with the organizer rather than a form. */
                editFor={event =>
                  isBriefEditable(event)
                    ? () =>
                        navigation.navigate('Plan', { requestId: event.refId })
                    : undefined
                }
              />
            </FadeInUp>
          ) : null}

          {/* Events streaming this minute — straight under the customer's own
              event, because it is the one thing on Home that will not be
              there later. Gone entirely when nothing is live. */}
          <FadeInUp delay={110}>
            <LiveStreams
              renderHeader={liveCount => (
                <View style={sectionStyles.block}>
                  <SectionHead
                    title={LIVE_STREAMS_COPY.title}
                    tone={LIVE_TONE}
                    icon="broadcast"
                    actionLabel={`${liveCount} live`}
                  />
                </View>
              )}
              onOpenStream={eventId =>
                navigation.navigate('PublicEventLive', { eventId })
              }
            />
          </FadeInUp>

          {/*
          The occasions, straight under the button that sends a brief.

          They are the same action the form is — start planning something —
          and they are the way in for a customer who would rather tap
          "Wedding" than fill four fields. Down at the bottom they arrived
          after the events, the coupons and the packages, which is well past
          the point where somebody who did not want the form had given up.
        */}
          {/* The best-ranked organizers anywhere — one row, and "See all"
              for the full grid. Hides itself when there is nobody to show. */}
          <FadeInUp delay={40}>
            <TopOrganizersRow
              style={sectionStyles.block}
              onPressOrganizer={organizerId =>
                navigation.navigate('Organizer', { organizerId })
              }
              onPressSeeAll={() => navigation.navigate('TopOrganizers')}
            />
          </FadeInUp>

          {occasions && (
            <FadeInUp delay={60} style={sectionStyles.block}>
              <OccasionGrid
                data={occasions}
                onPressOccasion={occasionId =>
                  navigation.navigate('Plan', { occasionId })
                }
                onPressSeeAll={() =>
                  navigation.navigate('List', { kind: 'occasions' })
                }
              />
            </FadeInUp>
          )}

          {packages && (
            <FadeInUp delay={240} style={sectionStyles.block}>
              <Packages
                data={packages}
                // A package's art key is its occasion id, so opening one lands
                // the planner on that occasion rather than a blank first step.
                onPressPackage={item =>
                  navigation.navigate('Plan', { occasionId: item.art })
                }
                onPressSeeAll={() =>
                  navigation.navigate('List', { kind: 'packages' })
                }
                savedIds={savedPackageIds}
                onToggleSaved={toggleSavedPackage}
              />
            </FadeInUp>
          )}

          {/* Coupons straight after the packages: a customer comparing
              prices is the one a discount code is for. */}
          {offers && (
            <FadeInUp delay={300} style={sectionStyles.block}>
              <Offers
                data={offers}
                /*
                 * Opens the coupon's terms rather than "claiming" it. A coupon is
                 * a code that does its work at checkout, and a tap that claimed
                 * something would be promising a discount no booking has agreed
                 * to yet.
                 */
                onPressOffer={setOpenCoupon}
                /* The row is a carousel, so most of the coupons are off screen. */
                onPressSeeAll={() =>
                  navigation.navigate('List', { kind: 'coupons' })
                }
              />
            </FadeInUp>
          )}

          {topOrganizers && (
            <FadeInUp delay={360} style={sectionStyles.block}>
              <TopOrganizers
                data={topOrganizers}
                // The full profile screen, not the old sheet: a sheet was the
                // right size for four facts and the wrong size for a portfolio,
                // a service list and a body of reviews.
                onPressOrganizer={organizerId =>
                  navigation.navigate('Organizer', { organizerId })
                }
                onPressSeeAll={() =>
                  navigation.navigate('List', { kind: 'organizers' })
                }
                onPressChangeCity={() => navigation.navigate('Location')}
              />
            </FadeInUp>
          )}

          {/*
            Public events — tickets to somebody else's night out.

            Below the planning half of the page on purpose: a planned event
            (quote → advance → booking) is what Home exists to start, and
            tickets are the second line of business. Still above the trust
            strip, so a customer with nothing to plan finds them.

            A teaser, not a second catalogue: four events, and "See all" goes
            to the Events tab, where the whole list and its filter sheet are.
          */}
          {/* The featured banner leads the events: the biggest nights out,
              one at a time. It removes itself when there is nothing to feature. */}
          <FadeInUp delay={100}>
            <FeaturedEvents
              style={sectionStyles.block}
              onViewAll={() => navigation.navigate('List', { kind: 'events' })}
              onOpenEvent={eventId =>
                navigation.navigate('PublicEventDetail', { eventId })
              }
            />
          </FadeInUp>

          <FadeInUp delay={120} style={sectionStyles.block}>
            {/*
              The heading goes in rather than above: the section decides
              whether it appears at all, and a title rendered out here stayed
              behind when the body did not, over an empty gap.
            */}
            <EventsNearYou
              header={
                <SectionHead
                  title={PUBLIC_EVENTS_COPY.sectionTitle}
                  tone={SECTION_TONE_GRADIENT.events}
                  actionLabel={PUBLIC_EVENTS_COPY.seeAll}
                  /* The Events tab, which is where the catalogue lives. */
                  onPressAction={() =>
                    navigation.navigate('List', { kind: 'eventsNear' })
                  }
                  testID="home-events-see-all"
                />
              }
              coordinates={coordinates ?? null}
              onOpenEvent={eventId =>
                navigation.navigate('PublicEventDetail', { eventId })
              }
            />
          </FadeInUp>

          {/*
            The three promises, at the foot of the screen.

            Last, deliberately: they are what somebody reads after they have
            seen the organizers and before they decide whether to trust the
            platform with a deposit. Admin-editable copy from the feed — the
            strip disappears entirely when nothing is configured, rather than
            making promises the business has not written.
          */}
          {banner ? <TrustStrip items={banner.trust} /> : null}
        </View>
      </ScrollView>

      <CalendarSheet
        visible={openSheet === 'when'}
        value={heroDraft.when}
        minIso={todayIso()}
        title="When is it?"
        onSelect={iso => setHeroField('when', iso)}
        onClose={() => setOpenSheet(null)}
      />

      <RangeSheet
        visible={openSheet === 'budget'}
        title="Budget range"
        subtitle="Organizers quote to this."
        value={budget}
        options={budgetOptions}
        onSelect={value => setHeroField('budget', value)}
        onClose={() => setOpenSheet(null)}
      />

      <GuestsSheet
        visible={openSheet === 'guests'}
        value={heroDraft.guests}
        options={banner?.options.guests ?? []}
        onSelect={value => setHeroField('guests', value)}
        onClose={() => setOpenSheet(null)}
      />

      <CouponSheet coupon={openCoupon} onClose={() => setOpenCoupon(null)} />
    </View>,
  );
}

export default HomeScreen;
