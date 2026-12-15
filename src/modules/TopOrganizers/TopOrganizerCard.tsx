import { Image, Pressable, View } from 'react-native';
import { AppText, EventlyIcon } from '../../Components';
import { absoluteFileUrl } from '../../services/urls';
import type { OrganizerDTO } from '../Home/types';
import { TOP_ACCENT, cardStyles as s } from './styles';

/** "music-concerts" or "Music & Concerts" → "Music & Concerts". */
function craftOf(o: OrganizerDTO & { primaryCategory?: string }): string {
  const raw = o.tags?.[0] || o.primaryCategory || o.city || o.location || '';
  return raw.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

/**
 * One top organizer: their photo with a verified tick, their name, what
 * they do, their rating and how many events they have run, and an arrow
 * into their profile. Tapping anywhere on the card opens it.
 */
export function TopOrganizerCard({
  organizer,
  layout,
  onPress,
}: {
  organizer: OrganizerDTO;
  /** `row` in Home's sideways row; `grid` two to a line on See all. */
  layout: 'row' | 'grid';
  onPress: () => void;
}) {
  const photo = absoluteFileUrl(
    organizer.profilePhoto?.url ||
      organizer.coverPhoto?.url ||
      organizer.gallery?.[0]?.url ||
      '',
  );
  const craft = craftOf(organizer);
  const events = organizer.events ?? 0;
  return (
    <Pressable
      style={({ pressed }) => [
        s.card,
        layout === 'row' ? s.inRow : s.inGrid,
        pressed && s.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${organizer.name}${
        organizer.rating > 0 ? `, rated ${organizer.rating.toFixed(1)}` : ''
      }, ${events} events`}
      testID={`top-organizer-${organizer.id}`}
    >
      <View style={s.head}>
        <View
          style={[
            s.avatar,
            { backgroundColor: organizer.avatarColor || TOP_ACCENT },
          ]}
        >
          {photo ? (
            <Image source={{ uri: photo }} style={s.avatarImage} />
          ) : (
            <AppText variant="body" style={s.avatarText}>
              {organizer.initials}
            </AppText>
          )}
          {organizer.verified ? (
            <View style={s.tick}>
              <EventlyIcon name="check-decagram" size={17} color={TOP_ACCENT} />
            </View>
          ) : null}
        </View>
        <AppText variant="bodySmall" style={s.name} numberOfLines={2}>
          {organizer.name}
        </AppText>
      </View>

      <AppText variant="caption" style={s.craft} numberOfLines={1}>
        {craft || 'Event organizer'}
      </AppText>

      <View style={s.foot}>
        <View>
          <View style={s.rating}>
            <EventlyIcon name="star" size={16} color="#f5a524" />
            <AppText variant="bodySmall" style={s.ratingText}>
              {organizer.rating > 0 ? organizer.rating.toFixed(1) : 'New'}
            </AppText>
          </View>
          <AppText variant="caption" style={s.events}>
            {`${events} ${events === 1 ? 'Event' : 'Events'}`}
          </AppText>
        </View>
        <View style={s.go}>
          <EventlyIcon name="arrow-top-right" size={20} color={TOP_ACCENT} />
        </View>
      </View>
    </Pressable>
  );
}

export default TopOrganizerCard;
