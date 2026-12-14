import { Image, Pressable, TouchableOpacity, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { absoluteFileUrl } from '../../../services/urls';
import type { OrganizerDTO, PackageItemDTO } from '../../Home/types';
import { formatEventWhen, formatPrice } from '../../PublicEvents/constants';
import type { EventCard } from '../../PublicEvents/types';
import { cardStyles as s } from '../cards.styles';
import { SEARCH_ACCENT, SEARCH_NAVY_DEEP } from '../constants';

const FACE_COLORS = ['#ffb547', '#7c5cdb', '#3cc9a1'];
const MUTED = '#6b7385';

function Heart({
  saved,
  label,
  onPress,
}: {
  saved: boolean;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={s.heart}
      onPress={onPress}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityState={{ selected: saved }}
      accessibilityLabel={
        saved ? `Remove ${label} from wishlist` : `Add ${label} to wishlist`
      }
    >
      <EventlyIcon
        name={saved ? 'heart' : 'heart-outline'}
        size={18}
        color={saved ? '#ff5a7a' : SEARCH_NAVY_DEEP}
      />
    </TouchableOpacity>
  );
}

/** "Starting ₹60 /Person". */
function Price({ amount }: { amount: number }) {
  return (
    <AppText variant="h3" style={s.price}>
      {formatPrice(amount)}
      {amount > 0 ? (
        <AppText variant="caption" style={s.per}>
          {' /Person'}
        </AppText>
      ) : null}
    </AppText>
  );
}

/** One event: photo, category, title, where, when, price and who's going. */
export function EventSearchCard({
  event,
  saved,
  onToggleSaved,
  onPress,
}: {
  event: EventCard;
  saved: boolean;
  onToggleSaved: () => void;
  onPress: () => void;
}) {
  const where = [event.venueName, event.city].filter(Boolean).join(', ');
  const going = event.goingCount ?? 0;
  return (
    <Pressable
      style={({ pressed }) => [s.card, pressed && s.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${event.title}, ${formatEventWhen(
        event.startDateTime,
        event.timezone,
      )}`}
      testID={`search-event-${event.id}`}
    >
      <Image
        source={{ uri: absoluteFileUrl(event.coverUrl) }}
        style={s.photo}
        resizeMode="cover"
      />
      {event.category ? (
        <View style={s.pill}>
          <AppText variant="label" style={s.pillText} numberOfLines={1}>
            {event.category}
          </AppText>
        </View>
      ) : null}
      <Heart saved={saved} label={event.title} onPress={onToggleSaved} />

      <View style={s.body}>
        <AppText variant="h3" style={s.title} numberOfLines={1}>
          {event.title}
        </AppText>
        {where ? (
          <View style={s.line}>
            <EventlyIcon name="map-marker-outline" size={14} color={MUTED} />
            <AppText variant="caption" style={s.lineText} numberOfLines={1}>
              {where}
            </AppText>
          </View>
        ) : null}
        <View style={s.line}>
          <EventlyIcon name="calendar-blank-outline" size={14} color={MUTED} />
          <AppText variant="caption" style={s.lineText} numberOfLines={1}>
            {formatEventWhen(event.startDateTime, event.timezone)}
          </AppText>
        </View>
        <View style={s.foot}>
          {event.soldOut ? (
            <AppText variant="h3" style={s.price}>
              Sold out
            </AppText>
          ) : (
            <Price amount={event.startingPrice} />
          )}
          {going > 0 ? (
            <View style={s.faces}>
              {FACE_COLORS.slice(0, Math.min(going, 3)).map((c, i) => (
                <View
                  key={c}
                  style={[s.face, i > 0 && s.faceShift, { backgroundColor: c }]}
                >
                  <EventlyIcon name="account" size={13} color="#ffffff" />
                </View>
              ))}
              <View style={[s.face, s.faceShift, s.facePlus]}>
                <EventlyIcon name="plus" size={13} color="#ffffff" />
              </View>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

/** One package, in the same card as an event. */
export function PackageSearchCard({
  item,
  saved,
  onToggleSaved,
  onPress,
}: {
  item: PackageItemDTO;
  saved: boolean;
  onToggleSaved: () => void;
  onPress: () => void;
}) {
  const photo = absoluteFileUrl(item.photoUrl);
  return (
    <Pressable
      style={({ pressed }) => [s.card, pressed && s.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={item.title}
      testID={`search-package-${item.id}`}
    >
      {photo ? (
        <Image source={{ uri: photo }} style={s.photo} resizeMode="cover" />
      ) : (
        <View style={s.photo} />
      )}
      {item.badge ? (
        <View style={s.pill}>
          <AppText variant="label" style={s.pillText} numberOfLines={1}>
            {item.badge}
          </AppText>
        </View>
      ) : null}
      <Heart saved={saved} label={item.title} onPress={onToggleSaved} />
      <View style={s.body}>
        <AppText variant="h3" style={s.title} numberOfLines={1}>
          {item.title}
        </AppText>
        {item.organizer?.name ? (
          <View style={s.line}>
            <EventlyIcon name="account-tie-outline" size={14} color={MUTED} />
            <AppText variant="caption" style={s.lineText} numberOfLines={1}>
              {item.organizer.name}
            </AppText>
          </View>
        ) : null}
        {item.guests ? (
          <View style={s.line}>
            <EventlyIcon name="account-group-outline" size={14} color={MUTED} />
            <AppText variant="caption" style={s.lineText} numberOfLines={1}>
              {item.guests}
            </AppText>
          </View>
        ) : null}
        <View style={s.foot}>
          {item.price > 0 ? (
            <AppText variant="h3" style={s.price}>
              {formatPrice(item.price)}
            </AppText>
          ) : (
            <AppText variant="bodySmall" style={s.price}>
              {item.budget}
            </AppText>
          )}
        </View>
      </View>
    </Pressable>
  );
}

/** "Olivia J." — first name and an initial, as the reference shows. */
function shortName(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return name;
  return `${parts[0]} ${parts[parts.length - 1][0]}.`;
}

/** One expert (organizer): photo with a tick, name, craft and rating. */
export function ExpertCard({
  organizer,
  onPress,
}: {
  organizer: OrganizerDTO;
  onPress: () => void;
}) {
  const photo = absoluteFileUrl(
    organizer.profilePhoto?.url ||
      organizer.coverPhoto?.url ||
      organizer.gallery?.[0]?.url ||
      '',
  );
  const craft = organizer.tags?.[0] || organizer.city || organizer.location;
  return (
    <Pressable
      style={({ pressed }) => [s.expert, pressed && s.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${organizer.name}${
        organizer.rating > 0 ? `, rated ${organizer.rating.toFixed(1)}` : ''
      }`}
      testID={`search-expert-${organizer.id}`}
    >
      <View
        style={[
          s.avatar,
          { backgroundColor: organizer.avatarColor || SEARCH_ACCENT },
        ]}
      >
        {photo ? (
          <Image source={{ uri: photo }} style={s.avatarImage} />
        ) : (
          <AppText variant="h3" style={s.avatarText}>
            {organizer.initials}
          </AppText>
        )}
        {organizer.verified ? (
          <View style={s.tick}>
            <EventlyIcon
              name="check-decagram"
              size={16}
              color={SEARCH_ACCENT}
            />
          </View>
        ) : null}
      </View>
      <AppText variant="bodySmall" style={s.expertName} numberOfLines={1}>
        {shortName(organizer.name)}
      </AppText>
      {craft ? (
        <AppText variant="caption" style={s.expertCraft} numberOfLines={1}>
          {craft}
        </AppText>
      ) : null}
      <View style={s.rating}>
        <EventlyIcon name="star" size={13} color="#f5b544" />
        <AppText variant="caption" style={s.ratingText}>
          {organizer.rating > 0 ? organizer.rating.toFixed(1) : 'New'}
        </AppText>
      </View>
    </Pressable>
  );
}
