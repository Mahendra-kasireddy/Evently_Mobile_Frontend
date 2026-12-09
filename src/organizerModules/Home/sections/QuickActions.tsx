import { View } from 'react-native';
import { AppText, EventlyIcon, PressableScale } from '../../../Components';
import { HOME_COPY as COPY } from '../constants';
import { QUICK_LOOK } from '../design';
import { quickStyles as s } from '../styles';

export type QuickKey = keyof typeof QUICK_LOOK;
const ORDER: QuickKey[] = ['calendar', 'subvendors', 'tickets', 'coupons'];

/** Four round shortcuts: calendar, team, tickets, coupons. */
export function QuickActions({ onOpen }: { onOpen: (key: QuickKey) => void }) {
  return (
    <View style={s.row}>
      {ORDER.map(key => {
        const look = QUICK_LOOK[key];
        return (
          <PressableScale
            key={key}
            style={s.item}
            containerStyle={s.wrap}
            onPress={() => onOpen(key)}
            accessibilityRole="button"
            accessibilityLabel={COPY.quick[key]}
          >
            <View style={[s.circle, { backgroundColor: look.soft }]}>
              <EventlyIcon name={look.icon} size={24} color={look.ink} />
            </View>
            <AppText variant="caption" style={s.label} numberOfLines={1}>
              {COPY.quick[key]}
            </AppText>
          </PressableScale>
        );
      })}
    </View>
  );
}

export default QuickActions;
