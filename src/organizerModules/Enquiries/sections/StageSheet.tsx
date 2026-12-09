import { Modal, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, EventlyIcon, GradientFill } from '../../../Components';
import { ORG_ACCENT, ORG_ACTION_GRADIENT } from '../../Events/design';
import { sheetStyles as s } from '../../Events/styles';
import { ENQUIRIES_COPY as COPY } from '../constants';
import type { EnquiryFilter, FilterChip } from '../types';

/**
 * The Events tab's filter button, on the Enquiries side: pick a stage. Same
 * look as the events filter sheet; a tap applies at once.
 */
export function StageSheet({
  visible,
  chips,
  filter,
  onFilter,
  onClose,
}: {
  visible: boolean;
  chips: FilterChip[];
  filter: EnquiryFilter;
  onFilter: (filter: EnquiryFilter) => void;
  onClose: () => void;
}) {
  const shown = chips.find(c => c.key === filter)?.count ?? 0;
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable style={s.overlay} onPress={onClose} accessibilityLabel="Close">
        <Pressable onPress={() => undefined}>
          <SafeAreaView edges={['bottom']} style={s.sheet}>
            <View style={s.grabber} />
            <View style={s.headRow}>
              <AppText variant="h2" style={s.title}>
                {COPY.sheetTitle}
              </AppText>
            </View>
            <View style={s.group} accessibilityRole="radiogroup">
              <AppText variant="bodySmall" style={s.label}>
                {COPY.sheetStage}
              </AppText>
              <View style={s.options}>
                {chips.map(chip => {
                  const on = chip.key === filter;
                  return (
                    <Pressable
                      key={chip.key}
                      style={({ pressed }) => [
                        s.option,
                        on && s.optionOn,
                        pressed && s.pressed,
                      ]}
                      onPress={() => onFilter(chip.key)}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: on }}
                    >
                      {on ? (
                        <EventlyIcon
                          name="check"
                          size={15}
                          color={ORG_ACCENT.saffron}
                        />
                      ) : null}
                      <AppText
                        variant="bodySmall"
                        style={[s.optionText, on && s.optionTextOn]}
                      >
                        {chip.label}
                      </AppText>
                    </Pressable>
                  );
                })}
              </View>
            </View>
            <Pressable
              style={s.done}
              onPress={onClose}
              accessibilityRole="button"
            >
              <GradientFill colors={ORG_ACTION_GRADIENT} direction="across" />
              <AppText variant="button" style={s.doneText}>
                {COPY.sheetDone(shown)}
              </AppText>
            </Pressable>
          </SafeAreaView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export default StageSheet;
