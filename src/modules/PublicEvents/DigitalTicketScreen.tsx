import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  ActivityIndicator,
  Image,
  Linking,
  Platform,
  ScrollView,
  Share,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import { AppText, EventlyIcon } from '../../Components';
import { absoluteFileUrl } from '../../services/urls';
import type { RootStackParamList } from '../../navigation/types';
import { PUBLIC_EVENTS_COPY } from './constants';
import { useDigitalTicket } from './hooks';
import { PE_NAVY } from './styles';
import { ticketStyles as s } from './ticket.styles';
import type { DigitalTicket } from './types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'DigitalTicket'>;
type Route = RouteProp<RootStackParamList, 'DigitalTicket'>;

/** "Sep 11, 2026" and "20:00", in the event's own time zone. */
function dateAndTime(iso: string | null, timezone: string) {
  if (!iso) return { date: '—', time: '—' };
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return { date: '—', time: '—' };
  const fmt = (opts: Intl.DateTimeFormatOptions) => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        ...opts,
        timeZone: timezone || undefined,
      }).format(at);
    } catch {
      return new Intl.DateTimeFormat('en-US', opts).format(at);
    }
  };
  return {
    date: fmt({ month: 'short', day: 'numeric', year: 'numeric' }),
    time: fmt({ hour: '2-digit', minute: '2-digit', hour12: false }),
  };
}

/** Maps, pointed at the venue: its pin when it has one, else its address. */
function openDirections(ticket: DigitalTicket) {
  const v = ticket.venue ?? {};
  const place = [v.name, v.address, v.city].filter(Boolean).join(', ');
  const hasPin =
    typeof v.latitude === 'number' && typeof v.longitude === 'number';
  const target = hasPin ? `${v.latitude},${v.longitude}` : place;
  if (!target) return;
  const q = encodeURIComponent(target);
  const url =
    Platform.OS === 'ios'
      ? `http://maps.apple.com/?daddr=${q}`
      : `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  Linking.openURL(url).catch(() => undefined);
}

function Cell({ k, v }: { k: string; v: string }) {
  return (
    <View style={s.cell}>
      <AppText variant="caption" style={s.key}>
        {k}
      </AppText>
      <AppText variant="body" style={s.value} numberOfLines={2}>
        {v || '—'}
      </AppText>
    </View>
  );
}

/**
 * The e-ticket, to hold up at the door.
 *
 * The event photo, then the booking in two columns, a tear line, and the
 * entry code. The QR is drawn by the server and arrives as an SVG, so the
 * token it encodes never reaches this app — what travels is a picture of it.
 * A cancelled or refunded ticket keeps this page and loses its code.
 */
export function DigitalTicketScreen() {
  const navigation = useNavigation<Nav>();
  const { params } = useRoute<Route>();
  const insets = useSafeAreaInsets();
  const { data, loading, error, refetch } = useDigitalTicket(params.ticketId);

  const share = () => {
    if (!data) return;
    const when = dateAndTime(data.startDateTime, data.timezone);
    Share.share({
      message: `${data.eventTitle} — ${when.date}, ${when.time}. Booking ${data.bookingReference}, ticket ${data.code}.`,
    }).catch(() => undefined);
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <View style={s.header}>
        <TouchableOpacity
          style={s.headerButton}
          onPress={navigation.goBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <EventlyIcon name="chevron-left" size={24} color={PE_NAVY} />
        </TouchableOpacity>
        <AppText variant="h3" style={s.headerTitle}>
          E-Ticket
        </AppText>
        <TouchableOpacity
          style={s.headerButton}
          onPress={share}
          disabled={!data}
          accessibilityRole="button"
          accessibilityLabel="Save or share this ticket"
          testID="ticket-share"
        >
          <EventlyIcon name="tray-arrow-down" size={20} color={PE_NAVY} />
        </TouchableOpacity>
      </View>

      {loading && !data ? (
        <View style={s.centre}>
          <ActivityIndicator size="large" color={PE_NAVY} />
        </View>
      ) : error || !data ? (
        <View style={s.centre}>
          <AppText variant="body" style={s.muted}>
            {error?.message ?? 'We could not open that ticket.'}
          </AppText>
          <TouchableOpacity style={s.retry} onPress={refetch}>
            <AppText variant="buttonSmall" style={s.retryText}>
              {PUBLIC_EVENTS_COPY.retry}
            </AppText>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView
            contentContainerStyle={s.content}
            showsVerticalScrollIndicator={false}
          >
            <View style={s.pass}>
              <View style={s.passTop}>
                <Image
                  source={{ uri: absoluteFileUrl(data.coverUrl) }}
                  style={s.cover}
                  resizeMode="cover"
                />
                {data.checkedInAt ? (
                  <View style={s.checked}>
                    <EventlyIcon
                      name="check-circle"
                      size={13}
                      color="#1d9e75"
                    />
                    <AppText variant="label" style={s.checkedText}>
                      {PUBLIC_EVENTS_COPY.checkedIn}
                    </AppText>
                  </View>
                ) : null}

                {(() => {
                  const when = dateAndTime(data.startDateTime, data.timezone);
                  const v = data.venue ?? {};
                  return (
                    <View style={s.grid}>
                      <Cell k="Booking ID" v={data.bookingReference} />
                      <Cell k="Customer Name" v={data.customerName} />
                      <Cell k="Event" v={data.eventTitle} />
                      <Cell
                        k="Location"
                        v={[v.name, v.city].filter(Boolean).join(', ')}
                      />
                      <Cell k="Event Date" v={when.date} />
                      <Cell k="Event Time" v={when.time} />
                      <Cell k="Ticket Type" v={data.ticketTypeName} />
                      <Cell k="Admits" v="1" />
                    </View>
                  );
                })()}
              </View>

              <View style={s.tear}>
                <View style={s.dash} />
                <View style={[s.notch, s.notchLeft]} />
                <View style={[s.notch, s.notchRight]} />
              </View>

              <View style={s.stub}>
                {data.qrSvg ? (
                  <>
                    {/* The server's drawing, rendered as-is. */}
                    <SvgXml xml={data.qrSvg} width={170} height={170} />
                    {/* The short code, for when a camera will not focus. */}
                    <AppText variant="h3" style={s.code}>
                      {data.code}
                    </AppText>
                    <AppText variant="caption" style={s.hint}>
                      {PUBLIC_EVENTS_COPY.showAtEntry}
                    </AppText>
                  </>
                ) : (
                  <AppText variant="bodySmall" style={s.muted}>
                    This ticket is {data.status.replace('_', ' ')}, so it has no
                    entry code.
                  </AppText>
                )}
              </View>
            </View>

            {/* The event itself — its stream and memories — one tap away. */}
            <TouchableOpacity
              style={s.link}
              onPress={() =>
                navigation.navigate('PublicEventDetail', {
                  eventId: data.eventId,
                })
              }
              accessibilityRole="button"
            >
              <AppText variant="buttonSmall" style={s.linkText}>
                View Event
              </AppText>
              <EventlyIcon name="chevron-right" size={16} color={PE_NAVY} />
            </TouchableOpacity>
          </ScrollView>

          <View style={[s.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
            <TouchableOpacity
              style={s.primary}
              onPress={() => openDirections(data)}
              accessibilityRole="button"
              testID="get-direction"
            >
              <EventlyIcon name="directions" size={18} color="#ffffff" />
              <AppText variant="button" style={s.primaryText}>
                Get Direction
              </AppText>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

export default DigitalTicketScreen;
