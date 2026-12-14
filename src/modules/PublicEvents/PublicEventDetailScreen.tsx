import { useCallback, useEffect, useState } from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  ActivityIndicator,
  Appearance,
  Image,
  Linking,
  ScrollView,
  Share,
  StatusBar,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, EventlyIcon } from '../../Components';
import { absoluteFileUrl } from '../../services/urls';
import type { RootStackParamList } from '../../navigation/types';
import { useWishlist } from '../Wishlist/store';
import {
  LIVE_LABEL,
  PUBLIC_EVENTS_COPY,
  formatEventWhen,
  formatPrice,
  initialsOf,
  saleNote,
} from './constants';
import { detailStyles as s } from './detail.styles';
import { useEventDetail } from './hooks';
import { TicketSheet } from './sections/TicketSheet';
import { PE_ACCENT, PE_NAVY } from './styles';

type Nav = NativeStackNavigationProp<RootStackParamList, 'PublicEventDetail'>;
type Route = RouteProp<RootStackParamList, 'PublicEventDetail'>;

/** The faces in "N People are Joined" — colours only; buyers stay private. */
const FACE_COLORS = ['#ffb547', '#7c5cdb', '#3cc9a1', '#5b9bff'];

/** "1K", "12.4K" — the reference's short count. */
function shortCount(n: number): string {
  if (n >= 1000) {
    const k = n / 1000;
    return `${k >= 10 ? Math.round(k) : Math.round(k * 10) / 10}K`;
  }
  return String(n);
}

/**
 * One public event, and the decision to go to it.
 *
 * The cover photo on top with back, wishlist and share; a white sheet over
 * it with the category, title, where and when, who is going, the story and
 * the organizer's contact. "Book Ticket" opens the ticket-type sheet.
 *
 * Everything that governs what the customer may do — buy, watch, upload —
 * arrives from the server as a yes or a no; this screen renders the answers.
 */
export function PublicEventDetailScreen() {
  const navigation = useNavigation<Nav>();
  const { params } = useRoute<Route>();
  const insets = useSafeAreaInsets();
  const wishlist = useWishlist();
  const { data, loading, error, refetch } = useEventDetail(params.eventId);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  /* Opened with the sheet already up (from the live stream's "Book"). */
  useEffect(() => {
    if (params.openBooking && data) setSheetOpen(true);
  }, [params.openBooking, data]);

  /* The photo runs under the status bar, so the clock is drawn light here
     and handed back to the app's style when the screen loses focus. */
  const onCover = Boolean(data);
  useFocusEffect(
    useCallback(() => {
      if (!onCover) return undefined;
      StatusBar.setBarStyle('light-content', true);
      return () =>
        StatusBar.setBarStyle(
          Appearance.getColorScheme() === 'dark'
            ? 'light-content'
            : 'dark-content',
          true,
        );
    }, [onCover]),
  );

  if (loading && !data) {
    return (
      <View style={s.centre}>
        <ActivityIndicator size="large" color={PE_ACCENT} />
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={s.centre}>
        <AppText variant="body" style={s.muted}>
          {error?.message ?? 'We could not open that event.'}
        </AppText>
        <TouchableOpacity style={s.retry} onPress={refetch}>
          <AppText variant="buttonSmall" style={s.retryText}>
            {PUBLIC_EVENTS_COPY.retry}
          </AppText>
        </TouchableOpacity>
      </View>
    );
  }

  const live = data.live;
  const sellable = data.canBook && !data.soldOut;
  const holder = data.you.hasTicket;
  /* Why "Book Ticket" may have nothing behind it — told apart, because the
     per-person limit, "sales open Friday" and "sold out" are different news. */
  const onSaleWithSeats = data.ticketTypes.filter(
    t => t.onSale && t.available > 0,
  );
  const limitReached =
    sellable &&
    onSaleWithSeats.length > 0 &&
    onSaleWithSeats.every(t => t.maxForYou <= 0);
  const note = saleNote(
    data.saleState,
    data.soldOut,
    data.salesOpenAt,
    data.timezone,
  );
  const nothingOnSale = sellable && onSaleWithSeats.length === 0;
  const canBookMore = sellable && !limitReached && !nothingOnSale;
  const lowestPrice = data.ticketTypes.length
    ? Math.min(...data.ticketTypes.map(t => t.price))
    : null;
  const address = [data.venue?.name, data.venue?.address, data.venue?.city]
    .filter(Boolean)
    .join(', ');
  const going = data.goingCount ?? 0;
  const saved = wishlist.has('events', data.id);
  const description = data.description ?? '';
  const longAbout = description.length > 160;

  const share = () => {
    Share.share({
      message: `${data.title} — ${formatEventWhen(
        data.startDateTime,
        data.timezone,
      )}${address ? ` at ${address}` : ''}. Book on Hypie.`,
    }).catch(() => undefined);
  };
  const phone = (data.contactPhone ?? '').replace(/[^\d+]/g, '');

  return (
    <View style={s.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scroll}
      >
        <View style={s.cover}>
          <Image
            source={{ uri: absoluteFileUrl(data.coverUrl) }}
            style={s.coverImage}
            resizeMode="cover"
          />
          {/* A shade under the clock and the buttons, for any picture. */}
          <View
            style={[s.topShade, { height: insets.top + 90 }]}
            pointerEvents="none"
          >
            <Svg width="100%" height="100%">
              <Defs>
                <LinearGradient id="detailTopShade" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#000000" stopOpacity={0.5} />
                  <Stop offset="1" stopColor="#000000" stopOpacity={0} />
                </LinearGradient>
              </Defs>
              <Rect
                x={0}
                y={0}
                width="100%"
                height="100%"
                fill="url(#detailTopShade)"
              />
            </Svg>
          </View>
        </View>

        <View style={s.sheet}>
          <View style={s.pills}>
            {data.category ? (
              <View style={s.category}>
                <AppText variant="label" style={s.categoryText}>
                  {data.category}
                </AppText>
              </View>
            ) : null}
            {live.enabled && live.state === 'live' ? (
              <View style={s.flag}>
                <AppText variant="label" style={s.flagText}>
                  ● LIVE
                </AppText>
              </View>
            ) : data.soldOut ? (
              <View style={s.flag}>
                <AppText variant="label" style={s.flagText}>
                  {PUBLIC_EVENTS_COPY.soldOut}
                </AppText>
              </View>
            ) : null}
          </View>

          <AppText variant="h1" style={s.title}>
            {data.title}
          </AppText>

          {address ? (
            <View style={s.line}>
              <EventlyIcon
                name="map-marker-outline"
                size={18}
                color={PE_NAVY}
              />
              <AppText variant="bodySmall" style={s.lineText}>
                {address}
              </AppText>
            </View>
          ) : null}
          <View style={s.line}>
            <EventlyIcon
              name="calendar-blank-outline"
              size={18}
              color={PE_NAVY}
            />
            <AppText variant="bodySmall" style={s.lineText}>
              {formatEventWhen(data.startDateTime, data.timezone)}
            </AppText>
          </View>

          {going > 0 ? (
            <View style={s.joined} testID="event-joined">
              {FACE_COLORS.slice(0, Math.min(going, 4)).map((c, i) => (
                <View
                  key={c}
                  style={[s.face, i > 0 && s.faceShift, { backgroundColor: c }]}
                >
                  <EventlyIcon name="account" size={16} color="#ffffff" />
                </View>
              ))}
              <View style={[s.face, s.faceShift, s.facePlus]}>
                <EventlyIcon name="plus" size={16} color="#ffffff" />
              </View>
              <AppText variant="bodySmall" style={s.joinedText}>
                <AppText variant="bodySmall" style={s.joinedCount}>
                  {shortCount(going)}
                </AppText>
                {going === 1 ? ' Person has Joined' : ' People are Joined'}
              </AppText>
            </View>
          ) : null}

          {/* Already booked: say so, and where the ticket lives. */}
          {holder ? (
            <TouchableOpacity
              style={s.row}
              onPress={() => navigation.navigate('MyTickets')}
              accessibilityRole="button"
            >
              <View style={s.rowIcon}>
                <EventlyIcon
                  name="ticket-confirmation-outline"
                  size={20}
                  color={PE_ACCENT}
                />
              </View>
              <View style={s.rowText}>
                <AppText variant="bodySmall" style={s.rowTitle}>
                  {data.you.checkedIn ? 'You’re checked in!' : 'You’re going!'}
                </AppText>
                <AppText variant="caption" style={s.rowNote}>
                  Your ticket is saved in My Tickets.
                </AppText>
              </View>
              <AppText variant="buttonSmall" style={s.rowAction}>
                View
              </AppText>
            </TouchableOpacity>
          ) : null}

          {description ? (
            <>
              <AppText variant="h3" style={s.sectionTitle}>
                About
              </AppText>
              <AppText
                variant="bodySmall"
                style={s.about}
                numberOfLines={aboutOpen ? undefined : 3}
              >
                {description}
              </AppText>
              {longAbout ? (
                <TouchableOpacity
                  onPress={() => setAboutOpen(v => !v)}
                  accessibilityRole="button"
                  hitSlop={6}
                >
                  <AppText variant="bodySmall" style={s.readMore}>
                    {aboutOpen ? 'Show less' : 'Read more'}
                  </AppText>
                </TouchableOpacity>
              ) : null}
            </>
          ) : null}

          {data.contactName ? (
            <>
              <AppText variant="h3" style={s.sectionTitle}>
                Contact Details
              </AppText>
              <View style={s.contact}>
                <View style={s.avatar}>
                  <AppText variant="body" style={s.avatarText}>
                    {initialsOf(data.contactName)}
                  </AppText>
                  <View style={s.verified}>
                    <EventlyIcon
                      name="check-decagram"
                      size={14}
                      color={PE_ACCENT}
                    />
                  </View>
                </View>
                <View style={s.contactText}>
                  <AppText
                    variant="body"
                    style={s.contactName}
                    numberOfLines={1}
                  >
                    {data.contactName}
                  </AppText>
                  <AppText variant="caption" style={s.contactRole}>
                    Organizer
                  </AppText>
                </View>
                {phone ? (
                  <>
                    <TouchableOpacity
                      style={s.contactButton}
                      onPress={() =>
                        Linking.openURL(`sms:${phone}`).catch(() => undefined)
                      }
                      accessibilityRole="button"
                      accessibilityLabel={`Message ${data.contactName}`}
                    >
                      <EventlyIcon
                        name="message-text-outline"
                        size={18}
                        color={PE_NAVY}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={s.contactButton}
                      onPress={() =>
                        Linking.openURL(`tel:${phone}`).catch(() => undefined)
                      }
                      accessibilityRole="button"
                      accessibilityLabel={`Call ${data.contactName}`}
                    >
                      <EventlyIcon
                        name="phone-outline"
                        size={18}
                        color={PE_NAVY}
                      />
                    </TouchableOpacity>
                  </>
                ) : data.contactEmail ? (
                  <TouchableOpacity
                    style={s.contactButton}
                    onPress={() =>
                      Linking.openURL(`mailto:${data.contactEmail}`).catch(
                        () => undefined,
                      )
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`Email ${data.contactName}`}
                  >
                    <EventlyIcon
                      name="email-outline"
                      size={18}
                      color={PE_NAVY}
                    />
                  </TouchableOpacity>
                ) : null}
              </View>
            </>
          ) : null}

          {/* Always listed, so a customer can see what this event offers.
              Each row opens only when the server says it may; otherwise it
              says why, greyed out. */}
          <AppText variant="h3" style={s.sectionTitle}>
            Live Stream & Memories
          </AppText>
          <TouchableOpacity
            style={[s.row, s.rowFirst, !live.enabled && s.rowOff]}
            disabled={!live.enabled}
            onPress={() =>
              navigation.navigate('PublicEventLive', { eventId: data.id })
            }
            accessibilityRole="button"
            accessibilityState={{ disabled: !live.enabled }}
            testID="event-live-row"
          >
            <View style={[s.rowIcon, !live.enabled && s.rowIconOff]}>
              <EventlyIcon
                name={
                  !live.enabled
                    ? 'television-off'
                    : live.state === 'live'
                    ? 'broadcast'
                    : 'television-play'
                }
                size={20}
                color={live.enabled ? PE_ACCENT : '#8a93a3'}
              />
            </View>
            <View style={s.rowText}>
              <AppText variant="bodySmall" style={s.rowTitle}>
                {live.enabled
                  ? `Live Stream · ${LIVE_LABEL[live.state]}`
                  : 'Live Stream'}
              </AppText>
              <AppText variant="caption" style={s.rowNote}>
                {!live.enabled
                  ? 'The organizer hasn’t set up a live stream for this event.'
                  : live.canWatch
                  ? 'You can watch this one.'
                  : live.access === 'ticketed'
                  ? 'Book a ticket to watch the stream.'
                  : 'Open to everyone once it starts.'}
              </AppText>
            </View>
            {live.enabled ? (
              <EventlyIcon name="chevron-right" size={20} color={PE_NAVY} />
            ) : null}
          </TouchableOpacity>

          {(() => {
            const open = data.memories.enabled && data.memories.canView;
            return (
              <TouchableOpacity
                style={[s.row, !open && s.rowOff]}
                disabled={!open}
                onPress={() =>
                  navigation.navigate('EventMemories', { eventId: data.id })
                }
                accessibilityRole="button"
                accessibilityState={{ disabled: !open }}
                testID="event-memories-row"
              >
                <View style={[s.rowIcon, !open && s.rowIconOff]}>
                  <EventlyIcon
                    name={open ? 'image-multiple-outline' : 'image-off-outline'}
                    size={20}
                    color={open ? PE_ACCENT : '#8a93a3'}
                  />
                </View>
                <View style={s.rowText}>
                  <AppText variant="bodySmall" style={s.rowTitle}>
                    Event Memories
                  </AppText>
                  <AppText variant="caption" style={s.rowNote}>
                    {open
                      ? data.memories.canUpload
                        ? 'See the photos and add your own.'
                        : 'See the photos from the event.'
                      : !data.memories.enabled
                      ? 'The organizer hasn’t turned on shared memories for this event.'
                      : holder
                      ? 'The gallery opens to attendees once the organizer allows it.'
                      : 'Book a ticket to see and share the event photos.'}
                  </AppText>
                </View>
                {open ? (
                  <EventlyIcon name="chevron-right" size={20} color={PE_NAVY} />
                ) : null}
              </TouchableOpacity>
            );
          })()}
        </View>
      </ScrollView>

      {/* Pinned over the photo, so they never slide up under the clock. */}
      <View style={[s.topButtons, { top: insets.top + 8 }]}>
        <TouchableOpacity
          style={s.roundButton}
          onPress={navigation.goBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <EventlyIcon name="chevron-left" size={24} color={PE_NAVY} />
        </TouchableOpacity>
        <View style={s.topRight}>
          <TouchableOpacity
            style={s.roundButton}
            onPress={() => wishlist.toggle('events', data.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: saved }}
            accessibilityLabel={
              saved ? 'Remove from wishlist' : 'Add to wishlist'
            }
            testID="event-wishlist"
          >
            <EventlyIcon
              name={saved ? 'heart' : 'heart-outline'}
              size={20}
              color={saved ? '#ff5a7a' : PE_NAVY}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={s.roundButton}
            onPress={share}
            accessibilityRole="button"
            accessibilityLabel="Share this event"
          >
            <EventlyIcon
              name="share-variant-outline"
              size={19}
              color={PE_NAVY}
            />
          </TouchableOpacity>
        </View>
      </View>

      {limitReached ? (
        <AppText variant="caption" style={s.barNote}>
          You’ve booked the most tickets allowed per person for this event.
        </AppText>
      ) : null}
      <View style={[s.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        {lowestPrice !== null && canBookMore ? (
          <View style={s.price}>
            <AppText variant="caption" style={s.priceLabel}>
              Starting at
            </AppText>
            <AppText variant="h2" style={s.priceValue}>
              {lowestPrice > 0 ? formatPrice(lowestPrice) : 'Free'}
              {lowestPrice > 0 ? (
                <AppText variant="caption" style={s.pricePer}>
                  {' /Person'}
                </AppText>
              ) : null}
            </AppText>
          </View>
        ) : null}
        <TouchableOpacity
          style={[s.book, !canBookMore && s.bookOff]}
          disabled={!canBookMore}
          onPress={() => setSheetOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={PUBLIC_EVENTS_COPY.bookCta}
          testID="book-ticket"
        >
          <AppText variant="button" style={s.bookText} numberOfLines={1}>
            {data.soldOut
              ? PUBLIC_EVENTS_COPY.soldOut
              : limitReached
              ? 'Booking Limit Reached'
              : nothingOnSale
              ? note || 'Tickets Not On Sale'
              : holder
              ? 'Book More Tickets'
              : PUBLIC_EVENTS_COPY.bookCta}
          </AppText>
        </TouchableOpacity>
      </View>

      <TicketSheet
        visible={sheetOpen}
        ticketTypes={data.ticketTypes}
        timezone={data.timezone}
        canBook={canBookMore}
        onClose={() => setSheetOpen(false)}
        onContinue={(ticketTypeId, quantity) => {
          setSheetOpen(false);
          navigation.navigate('EventCheckout', {
            eventId: data.id,
            ticketTypeId,
            quantity,
          });
        }}
      />
    </View>
  );
}

export default PublicEventDetailScreen;
