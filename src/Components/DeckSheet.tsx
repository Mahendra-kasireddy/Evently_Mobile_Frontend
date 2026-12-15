import { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from './AppText';
import { deckTone, type DeckCardModel } from './DeckCard';
import { useReducedMotion } from './Motion';
import { artFor } from './OccasionArt';
import { fontWeights, spacing, typography } from '../theme';

const PHOTO = {
  wedding: require('../assets/images/MrandMrs.webp'),
  anniversary: require('../assets/images/MrandMrs.webp'),
  birthday: require('../assets/images/login_hero_birthday.webp'),
  naming: require('../assets/images/login_hero_naming.jpg'),
  corporate: require('../assets/images/Corporate.jpeg'),
  housewarming: require('../assets/images/flowers_workspace.webp'),
} as const;

export interface DeckSheetDetail {
  label: string;
  value: string;
}

export interface DeckSheetAction {
  label: string;
  onPress: () => void;
}

/**
 * A deck card, opened: a bottom sheet in the card's own colour (from the
 * reference) — a handle, the occasion photo large in an arch, the title and
 * sub-line, chips, a panel of details, and two buttons: a quiet outlined one
 * on the left and the main, black one on the right.
 *
 * It rises from the bottom over a dimmed screen; a tap on the dim, the
 * handle area, the quiet button or the system back closes it. Empty details
 * are dropped rather than shown as a dash.
 */
export function DeckSheet({
  card,
  index,
  chips = [],
  details = [],
  primary,
  secondary,
  onClose,
}: {
  /** The card that was tapped — null hides the sheet. */
  card: DeckCardModel | null;
  /** Its position in the deck, for its colour. */
  index: number;
  /** Small pills under the title; the last one is drawn dark. */
  chips?: string[];
  details?: DeckSheetDetail[];
  primary: DeckSheetAction;
  /** Defaults to "Close". */
  secondary?: DeckSheetAction;
  onClose: () => void;
}) {
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const rise = useRef(new Animated.Value(0)).current;
  const visible = card !== null;

  useEffect(() => {
    if (!visible) return;
    rise.setValue(reduced ? 1 : 0);
    if (!reduced) {
      Animated.spring(rise, {
        toValue: 1,
        friction: 9,
        tension: 60,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, reduced, rise]);

  if (!card) return null;
  const tone = deckTone(index);
  const photo = card.photoUri
    ? { uri: card.photoUri }
    : PHOTO[artFor(card.occasion)];
  const shownChips = chips.filter(Boolean);
  const shownDetails = details.filter(d => d.value && d.value.trim());
  const quiet = secondary ?? { label: 'Close', onPress: onClose };

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable style={s.dim} onPress={onClose} accessibilityLabel="Close" />
      <Animated.View
        style={[
          s.sheet,
          {
            backgroundColor: tone.bg,
            paddingBottom: Math.max(insets.bottom, spacing.md),
            transform: [
              {
                translateY: rise.interpolate({
                  inputRange: [0, 1],
                  outputRange: [700, 0],
                }),
              },
            ],
          },
        ]}
      >
        <Pressable onPress={onClose} hitSlop={12} style={s.handleWrap}>
          <View style={[s.handle, { backgroundColor: tone.shape }]} />
        </Pressable>

        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={s.scroll}
        >
          <View style={s.photoStage}>
            <View style={[s.arch, { backgroundColor: tone.shape }]}>
              <Image source={photo} style={s.photo} resizeMode="cover" />
            </View>
          </View>

          <AppText variant="h1" style={[s.title, { color: tone.ink }]}>
            {card.title}
          </AppText>
          {card.subline ? (
            <AppText variant="body" style={[s.sub, { color: tone.soft }]}>
              {card.subline}
            </AppText>
          ) : null}

          {shownChips.length ? (
            <View style={s.chips}>
              {shownChips.map((c, i) => {
                const dark =
                  i === shownChips.length - 1 && shownChips.length > 1;
                return (
                  <View key={`${c}-${i}`} style={[s.chip, dark && s.chipDark]}>
                    <AppText
                      variant="label"
                      style={[s.chipText, dark && s.chipTextDark]}
                    >
                      {c}
                    </AppText>
                  </View>
                );
              })}
            </View>
          ) : null}

          {shownDetails.length ? (
            <View style={s.panel}>
              {shownDetails.map((d, i) => (
                <View key={d.label} style={[s.row, i > 0 && s.rowSplit]}>
                  <AppText variant="bodySmall" style={s.rowLabel}>
                    {d.label}
                  </AppText>
                  <AppText
                    variant="bodySmall"
                    style={s.rowValue}
                    numberOfLines={2}
                  >
                    {d.value}
                  </AppText>
                </View>
              ))}
            </View>
          ) : null}
        </ScrollView>

        <View style={s.actions}>
          <Pressable
            style={({ pressed }) => [
              s.quiet,
              { borderColor: tone.ink },
              pressed && s.pressed,
            ]}
            onPress={quiet.onPress}
            accessibilityRole="button"
          >
            <AppText
              variant="button"
              style={[s.quietText, { color: tone.ink }]}
            >
              {quiet.label}
            </AppText>
          </Pressable>
          <Pressable
            style={({ pressed }) => [s.main, pressed && s.pressed]}
            onPress={primary.onPress}
            accessibilityRole="button"
            testID="deck-sheet-primary"
          >
            <AppText variant="button" style={s.mainText} numberOfLines={1}>
              {primary.label}
            </AppText>
          </Pressable>
        </View>
      </Animated.View>
    </Modal>
  );
}

const s = StyleSheet.create({
  dim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(10,10,20,0.55)',
  },
  sheet: {
    position: 'absolute',
    left: spacing.sm,
    right: spacing.sm,
    bottom: spacing.sm,
    maxHeight: '88%',
    borderRadius: 36,
    overflow: 'hidden',
  },
  handleWrap: {
    alignItems: 'center',
    paddingTop: spacing.s12,
    paddingBottom: 4,
  },
  handle: { width: 44, height: 5, borderRadius: 3 },
  scroll: { paddingHorizontal: spacing.s20, paddingBottom: spacing.md },
  photoStage: { alignItems: 'center', marginTop: spacing.xs },
  arch: {
    width: 240,
    height: 240,
    borderTopLeftRadius: 120,
    borderTopRightRadius: 120,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },
  photo: { width: '100%', height: '100%' },
  title: { ...typography.h1, marginTop: spacing.s20 },
  sub: { ...typography.body, marginTop: 2 },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.s12,
  },
  chip: {
    height: 32,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  chipDark: { backgroundColor: '#111111' },
  chipText: { color: '#1b1438', ...typography.label, ...fontWeights.semibold },
  chipTextDark: { color: '#ffffff' },
  panel: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 14,
  },
  rowSplit: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(27,20,56,0.15)',
  },
  rowLabel: { color: 'rgba(27,20,56,0.6)', ...typography.bodySmall },
  rowValue: {
    flexShrink: 1,
    textAlign: 'right',
    color: '#1b1438',
    ...typography.bodySmall,
    ...fontWeights.medium,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.s12,
    paddingHorizontal: spacing.s20,
    paddingTop: spacing.sm,
  },
  quiet: {
    height: 56,
    paddingHorizontal: spacing.lg,
    borderRadius: 28,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quietText: { ...typography.button, ...fontWeights.semibold },
  main: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111111',
  },
  mainText: { color: '#ffffff', ...typography.button, ...fontWeights.semibold },
  pressed: { opacity: 0.8 },
});

export default DeckSheet;
