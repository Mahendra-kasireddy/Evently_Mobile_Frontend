import type { ReactNode } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, EventlyIcon, GradientFill } from '../../../Components';
import { EVENTS_COPY as COPY } from '../constants';
import { ORG_ACCENT, ORG_ACTION_GRADIENT } from '../design';
import { sheetStyles as s } from '../styles';
import type {
  EventsFilter,
  EventsRefine,
  EventsSort,
  OccasionFilter,
} from '../types';
import { DEFAULT_REFINE } from '../utils';

const OCCASIONS: OccasionFilter[] = [
  'any',
  'wedding',
  'birthday',
  'naming',
  'housewarming',
  'anniversary',
  'corporate',
];
const SORTS: EventsSort[] = ['date', 'amountHigh', 'amountLow'];

/**
 * Filters, from the header's filter button: Occasion and Sort by as rows of
 * pills, and one button. A tap applies at once; the button shows how many
 * events are left and closes the sheet. Status stays on the screen's chips.
 */
export function FilterSheet({
  visible,
  filter,
  refine,
  onRefine,
  counts,
  onClose,
}: {
  visible: boolean;
  /** The screen's status chip — only to count what the button will show. */
  filter: EventsFilter;
  refine: EventsRefine;
  onRefine: (refine: EventsRefine) => void;
  counts: Record<EventsFilter, number>;
  onClose: () => void;
}) {
  const sheet = COPY.filterSheet;
  const canReset =
    refine.occasion !== DEFAULT_REFINE.occasion ||
    refine.sort !== DEFAULT_REFINE.sort;

  const pill = (key: string, label: string, on: boolean, press: () => void) => (
    <Pressable
      key={key}
      style={({ pressed }) => [
        s.option,
        on && s.optionOn,
        pressed && s.pressed,
      ]}
      onPress={press}
      accessibilityRole="radio"
      accessibilityState={{ checked: on }}
      testID={`events-refine-${key}`}
    >
      {on ? (
        <EventlyIcon name="check" size={15} color={ORG_ACCENT.saffron} />
      ) : null}
      <AppText variant="bodySmall" style={[s.optionText, on && s.optionTextOn]}>
        {label}
      </AppText>
    </Pressable>
  );

  const group = (label: string, pills: ReactNode) => (
    <View style={s.group} accessibilityRole="radiogroup">
      <AppText variant="bodySmall" style={s.label}>
        {label}
      </AppText>
      <View style={s.options}>{pills}</View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        style={s.overlay}
        onPress={onClose}
        accessibilityLabel={sheet.close}
      >
        <Pressable onPress={() => undefined}>
          <SafeAreaView edges={['bottom']} style={s.sheet}>
            <View style={s.grabber} />
            <View style={s.headRow}>
              <AppText variant="h2" style={s.title}>
                {sheet.title}
              </AppText>
              <Pressable
                onPress={() => onRefine(DEFAULT_REFINE)}
                disabled={!canReset}
                hitSlop={10}
                accessibilityRole="button"
              >
                <AppText
                  variant="bodySmall"
                  style={[s.reset, !canReset && s.resetOff]}
                >
                  {sheet.reset}
                </AppText>
              </Pressable>
            </View>

            {group(
              sheet.occasion,
              OCCASIONS.map(o =>
                pill(o, sheet.occasions[o], refine.occasion === o, () =>
                  onRefine({ ...refine, occasion: o }),
                ),
              ),
            )}
            {group(
              sheet.sort,
              SORTS.map(o =>
                pill(o, sheet.sorts[o], refine.sort === o, () =>
                  onRefine({ ...refine, sort: o }),
                ),
              ),
            )}

            <Pressable
              style={s.done}
              onPress={onClose}
              accessibilityRole="button"
              testID="events-refine-done"
            >
              <GradientFill colors={ORG_ACTION_GRADIENT} direction="across" />
              <AppText variant="button" style={s.doneText}>
                {sheet.done(counts[filter])}
              </AppText>
            </Pressable>
          </SafeAreaView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export default FilterSheet;
