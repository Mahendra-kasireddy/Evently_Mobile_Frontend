import { Image, TouchableOpacity, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { P_ACCENT, P_INK, ps as s } from '../profile.styles';
import type { OrganizerViewModel } from '../types';

/**
 * The top of the profile, as in the reference: on the left their category
 * on a white pill, their name with a verified tick, their rating and a
 * Message button; on the right their portrait in an arch over a soft ring.
 * No photo: their initials, big, in their colour, in the same arch.
 */
export function OrganizerHero({
  organizer,
  onMessage,
  isOpeningMessage,
}: {
  organizer: OrganizerViewModel;
  onMessage: () => void;
  isOpeningMessage: boolean;
}) {
  const rating = organizer.rating > 0 ? organizer.rating.toFixed(1) : 'New';
  return (
    <View style={s.hero}>
      <View style={s.ring} pointerEvents="none" />
      <View
        style={[
          s.portrait,
          organizer.photoUrl
            ? null
            : [s.monogram, { backgroundColor: organizer.avatarColor }],
        ]}
      >
        {organizer.photoUrl ? (
          <Image
            source={{ uri: organizer.photoUrl }}
            style={s.portraitImage}
            resizeMode="cover"
            accessibilityIgnoresInvertColors
          />
        ) : (
          <AppText variant="display" style={s.monogramText}>
            {organizer.initials}
          </AppText>
        )}
      </View>

      <View style={s.heroText}>
        {organizer.category ? (
          <View style={s.category}>
            <AppText variant="caption" style={s.categoryText} numberOfLines={1}>
              {organizer.category}
            </AppText>
          </View>
        ) : null}
        <AppText
          variant="h2"
          style={s.name}
          numberOfLines={3}
          adjustsFontSizeToFit
          minimumFontScale={0.7}
          accessibilityRole="header"
        >
          {organizer.name}
        </AppText>
        {organizer.verified ? (
          <View style={s.verified}>
            <EventlyIcon name="check-decagram" size={20} color={P_ACCENT} />
          </View>
        ) : null}
        <View style={s.rating}>
          <EventlyIcon name="star" size={17} color="#f5a524" />
          <AppText variant="bodySmall" style={s.ratingText}>
            {rating}
          </AppText>
        </View>
        <TouchableOpacity
          style={s.pill}
          onPress={onMessage}
          disabled={isOpeningMessage}
          accessibilityRole="button"
          accessibilityLabel={`Message ${organizer.name}`}
          testID="organizer-message"
        >
          <EventlyIcon name="message-text-outline" size={15} color="#ffffff" />
          <AppText variant="caption" style={s.pillText}>
            {isOpeningMessage ? 'Opening…' : 'Message'}
          </AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/** "16.2K" style counts. */
function compact(n: number): { value: string; plus: string } {
  if (n >= 1000) {
    const k = n / 1000;
    return {
      value: `${k >= 10 ? Math.round(k) : Math.round(k * 10) / 10}`,
      plus: 'K',
    };
  }
  return { value: String(n), plus: n > 0 ? '+' : '' };
}

function Stat({
  icon,
  value,
  plus,
  label,
}: {
  icon: string;
  value: string;
  plus: string;
  label: string;
}) {
  return (
    <View style={s.stat}>
      <View style={s.statMark}>
        <EventlyIcon name={icon} size={22} color={P_INK} />
      </View>
      <AppText variant="body" style={s.statValue}>
        {value}
        {plus ? (
          <AppText variant="body" style={s.statPlus}>
            {plus}
          </AppText>
        ) : null}
      </AppText>
      <AppText variant="caption" style={s.statLabel}>
        {label}
      </AppText>
    </View>
  );
}

/** Reviews, years, rating and events — always four, as in the reference. */
export function OrganizerStats({
  organizer,
  reviews,
}: {
  organizer: OrganizerViewModel;
  reviews: number;
}) {
  const r = compact(reviews);
  const e = compact(organizer.events);
  return (
    <View style={s.stats}>
      <Stat
        icon="account-group-outline"
        value={r.value}
        plus={r.plus}
        label="Reviews"
      />
      <Stat
        icon="briefcase-outline"
        value={organizer.years > 0 ? String(organizer.years) : '—'}
        plus={organizer.years > 0 ? '+' : ''}
        label="Years Ex."
      />
      <Stat
        icon="star-outline"
        value={organizer.rating > 0 ? organizer.rating.toFixed(1) : 'New'}
        plus=""
        label="Rating"
      />
      <Stat
        icon="calendar-month-outline"
        value={e.value}
        plus={e.plus}
        label="Events"
      />
    </View>
  );
}
