import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { spacing } from '../../../theme';
import { OUI, TONE, type OuiTone, ui } from '../../Shared/ui';
import { HOME_COPY as COPY } from '../constants';

export type QuickKey = 'calendar' | 'subvendors' | 'tickets' | 'coupons';
const ITEMS: Array<{ key: QuickKey; icon: string; tone: OuiTone }> = [
  { key: 'calendar', icon: 'calendar-month-outline', tone: 'blue' },
  { key: 'subvendors', icon: 'account-group-outline', tone: 'green' },
  { key: 'tickets', icon: 'ticket-confirmation-outline', tone: 'accent' },
  { key: 'coupons', icon: 'ticket-percent-outline', tone: 'amber' },
];

/** Four shortcuts, each on its own colour, with a word under each. */
export function QuickActions({ onOpen }: { onOpen: (key: QuickKey) => void }) {
  return (
    <View style={ui.stats}>
      {ITEMS.map(item => (
        <Pressable
          key={item.key}
          style={({ pressed }) => [ui.stat, pressed && ui.pressed]}
          onPress={() => onOpen(item.key)}
          accessibilityRole="button"
          accessibilityLabel={COPY.quick[item.key]}
          testID={`org-quick-${item.key}`}
        >
          <View style={[s.mark, { backgroundColor: TONE[item.tone].soft }]}>
            <EventlyIcon
              name={item.icon}
              size={24}
              color={TONE[item.tone].ink}
            />
          </View>
          <AppText variant="caption" style={s.label} numberOfLines={1}>
            {COPY.quick[item.key]}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  mark: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: OUI.ink, fontSize: 12, marginTop: spacing.sm },
});

export default QuickActions;
