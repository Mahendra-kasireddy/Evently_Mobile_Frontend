import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from './AppText';
import { EventlyIcon } from './EventlyIcon';
import { GradientFill } from './GradientFill';
import { fontWeights, spacing, typography } from '../theme';

export interface OptionGroup {
  title: string;
  options: Array<{ key: string; label: string }>;
  value: string;
  onChange: (key: string) => void;
}

const ACTION: [string, string] = ['#f29a3b', '#d9462f'];

/**
 * Filters, as a simple bottom sheet: a few rows of pills (the chosen one
 * white with an orange edge and a tick), Reset at the top, and one button
 * that says how many results are left. A tap applies at once.
 */
export function OptionSheet({
  visible,
  title = 'Filters',
  groups,
  resultLabel,
  canReset,
  onReset,
  onClose,
}: {
  visible: boolean;
  title?: string;
  groups: OptionGroup[];
  /** The button's words: "Show 3 events". */
  resultLabel: string;
  canReset: boolean;
  onReset: () => void;
  onClose: () => void;
}) {
  const insets = useSafeAreaInsets();
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable style={s.overlay} onPress={onClose} accessibilityLabel="Close">
        <Pressable
          onPress={() => undefined}
          style={[
            s.sheet,
            { paddingBottom: Math.max(insets.bottom, spacing.md) },
          ]}
        >
          <View style={s.grabber} />
          <View style={s.head}>
            <AppText variant="h2" style={s.title}>
              {title}
            </AppText>
            <Pressable
              onPress={onReset}
              disabled={!canReset}
              hitSlop={10}
              accessibilityRole="button"
            >
              <AppText
                variant="bodySmall"
                style={[s.reset, !canReset && s.resetOff]}
              >
                Reset
              </AppText>
            </Pressable>
          </View>
          {groups.map(g => (
            <View key={g.title} style={s.group} accessibilityRole="radiogroup">
              <AppText variant="bodySmall" style={s.label}>
                {g.title}
              </AppText>
              <View style={s.options}>
                {g.options.map(o => {
                  const on = o.key === g.value;
                  return (
                    <Pressable
                      key={o.key}
                      onPress={() => g.onChange(o.key)}
                      style={({ pressed }) => [
                        s.pill,
                        on && s.pillOn,
                        pressed && s.pressed,
                      ]}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: on }}
                    >
                      {on ? (
                        <EventlyIcon name="check" size={15} color="#e9782b" />
                      ) : null}
                      <AppText
                        variant="bodySmall"
                        style={[s.pillText, on && s.pillTextOn]}
                      >
                        {o.label}
                      </AppText>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}
          <Pressable
            style={s.done}
            onPress={onClose}
            accessibilityRole="button"
          >
            <GradientFill colors={ACTION} direction="across" />
            <AppText variant="button" style={s.doneText}>
              {resultLabel}
            </AppText>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(28,19,38,0.4)',
  },
  sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: spacing.s20,
  },
  grabber: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    marginTop: spacing.sm,
    marginBottom: spacing.s12,
    backgroundColor: '#ebebef',
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { color: '#241b2f', ...typography.h2 },
  reset: { color: '#e9782b', ...typography.bodySmall, ...fontWeights.semibold },
  resetOff: { color: '#a39aa9' },
  group: { marginTop: spacing.s20, gap: spacing.s12 },
  label: { color: '#241b2f', ...typography.bodySmall, ...fontWeights.bold },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 40,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: 'transparent',
    backgroundColor: '#f3f3f6',
  },
  pillOn: { borderColor: '#e9782b', backgroundColor: '#ffffff' },
  pillText: {
    color: '#241b2f',
    ...typography.bodySmall,
    ...fontWeights.semibold,
  },
  pillTextOn: { ...fontWeights.bold },
  pressed: { opacity: 0.7 },
  done: {
    height: 50,
    marginTop: spacing.lg,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  doneText: { color: '#ffffff', ...typography.button, ...fontWeights.bold },
});

export default OptionSheet;
