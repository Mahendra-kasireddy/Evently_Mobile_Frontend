import { TouchableOpacity, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { GUEST_NAVY } from '../constants';
import { headerStyles as s } from '../styles';

/**
 * The guest list's header: a round back button, and the event's name
 * centred with its date under it.
 */
export function GuestHeader({
  title,
  subtitle,
  onBack,
}: {
  title: string;
  subtitle?: string;
  onBack: () => void;
}) {
  return (
    <View style={s.bar}>
      <TouchableOpacity
        style={s.back}
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        hitSlop={6}
      >
        <EventlyIcon name="chevron-left" size={24} color={GUEST_NAVY} />
      </TouchableOpacity>
      <View style={s.titleBox}>
        <AppText
          variant="body"
          style={s.title}
          numberOfLines={1}
          accessibilityRole="header"
        >
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" style={s.subtitle} numberOfLines={1}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      <View style={s.spacer} />
    </View>
  );
}

export default GuestHeader;
