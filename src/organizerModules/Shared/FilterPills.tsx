import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AppText } from '../../Components';
import { ORG_ACCENT as HOME_ACCENT, ORG_INK as HOME_INK } from './palette';
import { ORG_WHITE_PAPER } from './paper';
import { fontWeights, spacing, typography } from '../../theme';

export interface PillItem<K extends string> {
  key: K;
  label: string;
}

/**
 * The one filter-chip row every organizer list uses: white pills, the chosen
 * one white, outlined in orange, with bold text; the rest light grey. `fill` shares the full width between
 * a few pills; otherwise the row scrolls sideways.
 */
export function FilterPills<K extends string>({
  items,
  value,
  onChange,
  fill = false,
  testIDPrefix,
}: {
  items: Array<PillItem<K>>;
  value: K;
  onChange: (key: K) => void;
  fill?: boolean;
  testIDPrefix?: string;
}) {
  const pills = items.map(item => {
    const on = item.key === value;
    return (
      <Pressable
        key={item.key}
        style={({ pressed }) => [
          s.pill,
          fill && s.pillFill,
          on && s.pillOn,
          pressed && s.pressed,
        ]}
        onPress={() => onChange(item.key)}
        accessibilityRole="tab"
        accessibilityState={{ selected: on }}
        accessibilityLabel={item.label}
        testID={testIDPrefix ? `${testIDPrefix}-${item.key}` : undefined}
      >
        <AppText
          variant="bodySmall"
          style={[s.text, on && s.textOn]}
          numberOfLines={1}
        >
          {item.label}
        </AppText>
      </Pressable>
    );
  });

  return fill ? (
    <View style={s.row} accessibilityRole="tablist">
      {pills}
    </View>
  ) : (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={s.row}
      accessibilityRole="tablist"
      keyboardShouldPersistTaps="handled"
    >
      {pills}
    </ScrollView>
  );
}

/**
 * The pill's measurements and colours — shared with the filter sheets so a
 * chip looks the same on the page and in a sheet: 40 high, fully rounded,
 * light grey, white with an orange outline when chosen, 0.7 when pressed.
 */
export const PILL = {
  height: 40,
  radius: 20,
  border: 1.5,
  pressedOpacity: 0.7,
  fill: ORG_WHITE_PAPER.well,
  fillOn: ORG_WHITE_PAPER.card,
} as const;

const s = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.s12,
    gap: spacing.sm,
  },
  pill: {
    height: PILL.height,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: PILL.radius,
    borderWidth: PILL.border,
    borderColor: 'transparent',
    backgroundColor: PILL.fill,
  },
  pillFill: { flex: 1, paddingHorizontal: spacing.xs },
  pillOn: { borderColor: HOME_ACCENT.saffron, backgroundColor: PILL.fillOn },
  pressed: { opacity: PILL.pressedOpacity },
  text: {
    color: HOME_INK.ink,
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  textOn: { ...fontWeights.bold },
});

export default FilterPills;
