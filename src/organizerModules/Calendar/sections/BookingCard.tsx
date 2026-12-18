import { View } from 'react-native';
import { AppText, EventlyIcon, PressableScale } from '../../../Components';
import { OUI, OrgDateTile, OrgPill, type OuiTone } from '../../Shared/ui';
import { CALENDAR_COPY as COPY } from '../constants';
import { bookingStyles as s } from '../styles';
import type { DayBooking, StatusTone } from '../types';

const TONE_OF: Record<StatusTone, OuiTone> = {
  amber: 'amber',
  green: 'green',
  blue: 'blue',
  grey: 'neutral',
  red: 'red',
};

/** One booking on the open day: who, where, how much — opens the event. */
export function BookingCard({
  item,
  onOpen,
}: {
  item: DayBooking;
  onOpen: () => void;
}) {
  const meta = [item.customerName, item.location].filter(Boolean).join(' · ');

  return (
    <PressableScale
      style={s.card}
      onPress={onOpen}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}. ${item.status.label}. ${COPY.open}`}
    >
      <View style={s.head}>
        <OrgDateTile day={item.day} sub={item.month} />
        <View style={s.body}>
          <AppText variant="body" style={s.title} numberOfLines={2}>
            {item.title}
          </AppText>
          {meta ? (
            <AppText variant="caption" style={s.meta} numberOfLines={2}>
              {meta}
            </AppText>
          ) : null}
        </View>
        <OrgPill label={item.status.label} tone={TONE_OF[item.status.tone]} />
      </View>
      <View style={s.foot}>
        <AppText variant="body" style={s.amount}>
          {item.amount}
        </AppText>
        <View style={s.open}>
          <AppText variant="bodySmall" style={s.openText}>
            {COPY.open}
          </AppText>
          <EventlyIcon name="chevron-right" size={18} color={OUI.accent} />
        </View>
      </View>
    </PressableScale>
  );
}

export default BookingCard;
