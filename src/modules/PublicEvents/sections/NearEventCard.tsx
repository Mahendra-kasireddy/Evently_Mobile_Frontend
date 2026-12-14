import type { StyleProp, ViewStyle } from 'react-native';
import { Image, TouchableOpacity, View } from 'react-native';
import {
  EventlyIcon,
  AppText,
  GradientFill,
  PressableScale,
} from '../../../Components';
import { absoluteFileUrl } from '../../../services/urls';
import {
  PUBLIC_EVENTS_COPY,
  categoryTint,
  formatEventWhen,
  formatPrice,
} from '../constants';
import { homeUi as s, ui } from '../ui.styles';
import { PE_NAVY } from '../styles';
import type { EventCard } from '../types';

/**
 * The colours a card can wear, in order along the row: a gradient for its
 * button, and tints for its price and the date and venue icons.
 */
const CARD_ACCENTS: Array<{
  gradient: [string, string];
  ink: string;
  soft: string;
  altInk: string;
  altSoft: string;
}> = [
  {
    gradient: ['#ff8a5c', '#e8433a'],
    ink: '#e2552f',
    soft: '#fff0e8',
    altInk: '#7c5cdb',
    altSoft: '#f1ecff',
  },
  {
    gradient: ['#9b7dff', '#5a35e0'],
    ink: '#6d4df2',
    soft: '#f1ecff',
    altInk: '#e2552f',
    altSoft: '#fff0e8',
  },
  {
    gradient: ['#3cc9a1', '#0e8a68'],
    ink: '#0f8a68',
    soft: '#e6f7f1',
    altInk: '#3b6fd8',
    altSoft: '#e9f0fd',
  },
  {
    gradient: ['#ffb547', '#e8791a'],
    ink: '#d36b0c',
    soft: '#fff4e2',
    altInk: '#c2416b',
    altSoft: '#fdeef3',
  },
  {
    gradient: ['#ff6f9f', '#c2416b'],
    ink: '#c2416b',
    soft: '#fdeef3',
    altInk: '#0f8a68',
    altSoft: '#e6f7f1',
  },
  {
    gradient: ['#5b9bff', '#2554b8'],
    ink: '#2b5aa8',
    soft: '#e9f0fd',
    altInk: '#d36b0c',
    altSoft: '#fff4e2',
  },
];

/** "Oct 18" — the short date on the picture. */
function shortDate(iso: string | null, timezone: string): string {
  if (!iso) return '';
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return '';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      timeZone: timezone || undefined,
    }).format(at);
  } catch {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
    }).format(at);
  }
}

/**
 * One "Events near you" card: cover with category and date, title, when and
 * where, the price and a View button. Shared by Home's row and the List
 * screen behind its "See all", so both show the same card.
 */
export function NearEventCard({
  event,
  index,
  onPress,
  style,
  saved,
  onToggleSaved,
}: {
  event: EventCard;
  /** Position in the list — picks the card's colour. */
  index: number;
  onPress: () => void;
  /** Width overrides: the row is fixed-width, the list is full-width. */
  style?: StyleProp<ViewStyle>;
  /** Wishlist heart; drawn only when `onToggleSaved` is given. */
  saved?: boolean;
  onToggleSaved?: () => void;
}) {
  const tint = categoryTint(event.category);
  /* Each card its own colour, so the row reads as a set of
       different nights out rather than one card repeated. */
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
  return (
    <PressableScale
      style={[s.card, style]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${event.title}, ${formatEventWhen(
        event.startDateTime,
        event.timezone,
      )}`}
      testID={`home-event-${event.id}`}
    >
      <View>
        <Image
          source={{ uri: absoluteFileUrl(event.coverUrl) }}
          style={s.cover}
          resizeMode="cover"
        />
        <View style={s.coverTop} pointerEvents="none">
          {event.category ? (
            <View style={[ui.pill, { backgroundColor: tint.bg }]}>
              <AppText
                variant="label"
                style={[ui.pillText, { color: tint.fg }]}
                numberOfLines={1}
              >
                {event.category}
              </AppText>
            </View>
          ) : (
            <View />
          )}
          <View style={s.dateChip}>
            <EventlyIcon
              name="calendar-blank-outline"
              size={11}
              color={PE_NAVY}
            />
            <AppText variant="label" style={s.dateChipText}>
              {shortDate(event.startDateTime, event.timezone)}
            </AppText>
          </View>
        </View>
        {onToggleSaved ? (
          <TouchableOpacity
            style={s.heart}
            onPress={onToggleSaved}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityState={{ selected: !!saved }}
            accessibilityLabel={
              saved
                ? `Remove ${event.title} from wishlist`
                : `Add ${event.title} to wishlist`
            }
            testID={`event-heart-${event.id}`}
          >
            <EventlyIcon
              name={saved ? 'heart' : 'heart-outline'}
              size={18}
              color={saved ? '#ff5a7a' : '#ffffff'}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={s.body}>
        <AppText variant="h3" style={s.title} numberOfLines={2}>
          {event.title}
        </AppText>
        {/* The organizer's own category and city. Nothing invented:
              the catalogue has no sub-genre to print under the name. */}
        <AppText variant="caption" style={s.kind} numberOfLines={1}>
          {[event.category, event.city].filter(Boolean).join(' · ')}
        </AppText>

        <View style={s.metaLine}>
          <View style={[s.metaIcon, { backgroundColor: accent.soft }]}>
            <EventlyIcon
              name="calendar-month-outline"
              size={12}
              color={accent.ink}
            />
          </View>
          <AppText variant="caption" style={s.kind} numberOfLines={1}>
            {formatEventWhen(event.startDateTime, event.timezone)}
          </AppText>
        </View>
        {event.venueName ? (
          <View style={s.metaLine}>
            <View style={[s.metaIcon, { backgroundColor: accent.altSoft }]}>
              <EventlyIcon name="map-marker" size={12} color={accent.altInk} />
            </View>
            <AppText variant="caption" style={s.kind} numberOfLines={1}>
              {event.venueName}
            </AppText>
          </View>
        ) : null}

        <View style={s.foot}>
          {/* The price on its own tinted pill, in the card's colour. */}
          <View style={[s.pricePill, { backgroundColor: accent.soft }]}>
            {event.soldOut || event.startingPrice <= 0 ? (
              <AppText
                variant="bodySmall"
                style={[s.priceAmount, { color: accent.ink }]}
                numberOfLines={1}
              >
                {event.soldOut ? PUBLIC_EVENTS_COPY.soldOut : 'Free'}
              </AppText>
            ) : (
              <AppText variant="label" style={s.priceFrom} numberOfLines={1}>
                {`${PUBLIC_EVENTS_COPY.from} `}
                <AppText
                  variant="bodySmall"
                  style={[s.priceAmount, { color: accent.ink }]}
                >
                  {formatPrice(event.startingPrice)}
                </AppText>
              </AppText>
            )}
          </View>
          {/* Drawn as a button, pressed as part of the card. */}
          <View style={s.view}>
            <GradientFill colors={accent.gradient} direction="across" />
            <AppText variant="label" style={s.viewText} numberOfLines={1}>
              {PUBLIC_EVENTS_COPY.viewEvent}
            </AppText>
            <EventlyIcon name="chevron-right" size={12} color="#ffffff" />
          </View>
        </View>
      </View>
    </PressableScale>
  );
}

export default NearEventCard;
