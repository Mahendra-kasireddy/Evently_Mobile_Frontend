import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { AppText } from './AppText';
import { EventlyIcon } from './EventlyIcon';
import { useReducedMotion } from './Motion';
import { artFor, type OccasionArtKey } from './OccasionArt';
import { fontWeights, spacing, typography } from '../theme';

/** The bundled photo per occasion (until the admin uploads one). */
const OCCASION_PHOTO: Record<OccasionArtKey, ImageSourcePropType> = {
  wedding: require('../assets/images/MrandMrs.webp'),
  anniversary: require('../assets/images/MrandMrs.webp'),
  birthday: require('../assets/images/login_hero_birthday.webp'),
  naming: require('../assets/images/login_hero_naming.jpg'),
  corporate: require('../assets/images/Corporate.jpeg'),
  housewarming: require('../assets/images/flowers_workspace.webp'),
};

/**
 * The deck's colours, in order, from the reference: forest, blush, lemon,
 * lilac, apricot — each with a deeper shade for the shape behind the photo
 * and the ink that reads on it.
 */
export const DECK_TONES = [
  {
    bg: '#2f7a4c',
    shape: '#276842',
    ink: '#ffffff',
    soft: 'rgba(255,255,255,0.8)',
  },
  {
    bg: '#f3b4da',
    shape: '#e79ccb',
    ink: '#1b1438',
    soft: 'rgba(27,20,56,0.7)',
  },
  {
    bg: '#ecd95f',
    shape: '#d9c44b',
    ink: '#1b1438',
    soft: 'rgba(27,20,56,0.7)',
  },
  {
    bg: '#b49be6',
    shape: '#9c80d8',
    ink: '#1b1438',
    soft: 'rgba(27,20,56,0.72)',
  },
  {
    bg: '#f1a24c',
    shape: '#e08a33',
    ink: '#1b1438',
    soft: 'rgba(27,20,56,0.72)',
  },
] as const;

/** The colours of the card at a position in the deck — the sheet uses them too. */
export function deckTone(index: number) {
  return DECK_TONES[index % DECK_TONES.length];
}

/** How tall a card is, and how much of it the next card leaves showing. */
export const DECK_CARD_HEIGHT = 300;
export const DECK_PEEK = 156;
const OVERLAP = DECK_CARD_HEIGHT - DECK_PEEK;

export interface DeckCardModel {
  /** Stable id, for the test id. */
  id: string;
  title: string;
  /** Under the title: "EVT-2026-1977 · Sreeja Events", "24 Nov · Hyderabad". */
  subline: string;
  /** Top right: "Booked · 3 days to go". */
  corner: string;
  /** The occasion, in words — picks the photo when there is no `photoUri`. */
  occasion: string;
  /** An uploaded photo for the occasion, absolute — '' for the bundled one. */
  photoUri?: string;
  /** 0–100. */
  progress: number;
  /** Beside the bar: "3 days" — '' for none. */
  progressLabel: string;
  /** The last line: "Next: Pay the balance", "Compare 3 quotes" — '' for none. */
  footLine: string;
  /** Spoken name of the card. */
  accessibilityLabel: string;
}

/**
 * One card in the deck (the reference's stacked people cards).
 *
 * Each card tucks under the next, so a card shows its header — the
 * occasion photo as an avatar, the title, a sub-line and a corner note — and
 * the top of its big photo; the last card shows all of itself, down to the
 * progress and the foot line. The whole card is one button.
 *
 * Entering a screen, the cards rise from the bottom one after another
 * (`enterKey` changes on every visit). With reduced motion they just appear.
 */
export function DeckCard({
  card,
  index,
  enterKey,
  onPress,
}: {
  card: DeckCardModel;
  index: number;
  /** Bumped each time the screen comes into view, to replay the entrance. */
  enterKey: number;
  onPress: () => void;
}) {
  const tone = deckTone(index);
  const photo = card.photoUri
    ? { uri: card.photoUri }
    : OCCASION_PHOTO[artFor(card.occasion)];
  const reduced = useReducedMotion();
  const rise = useRef(new Animated.Value(reduced ? 1 : 0)).current;

  useEffect(() => {
    if (reduced) {
      rise.setValue(1);
      return;
    }
    rise.setValue(0);
    const anim = Animated.spring(rise, {
      toValue: 1,
      delay: Math.min(index, 7) * 90,
      friction: 8,
      tension: 55,
      useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [enterKey, index, reduced, rise]);

  return (
    <Animated.View
      style={[
        s.wrap,
        index > 0 && s.overlap,
        {
          opacity: rise.interpolate({
            inputRange: [0, 0.35, 1],
            outputRange: [0, 1, 1],
          }),
          transform: [
            {
              translateY: rise.interpolate({
                inputRange: [0, 1],
                outputRange: [520, 0],
              }),
            },
          ],
        },
      ]}
    >
      <TouchableOpacity
        style={[s.card, { backgroundColor: tone.bg }]}
        activeOpacity={0.92}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={card.accessibilityLabel}
        testID={`deck-card-${card.id}`}
      >
        <View style={s.head}>
          <Image source={photo} style={s.avatar} resizeMode="cover" />
          <View style={s.headText}>
            <AppText
              variant="h3"
              style={[s.title, { color: tone.ink }]}
              numberOfLines={1}
            >
              {card.title}
            </AppText>
            {card.subline ? (
              <AppText
                variant="caption"
                style={[s.sub, { color: tone.soft }]}
                numberOfLines={1}
              >
                {card.subline}
              </AppText>
            ) : null}
          </View>
          {card.corner ? (
            <AppText
              variant="label"
              style={[s.corner, { color: tone.soft }]}
              numberOfLines={2}
            >
              {card.corner}
            </AppText>
          ) : null}
        </View>

        <View style={s.stage} pointerEvents="none">
          <View style={[s.hill, { backgroundColor: tone.shape }]} />
          <Image source={photo} style={s.hero} resizeMode="cover" />
        </View>

        <View style={s.foot}>
          <View style={s.progressRow}>
            <View style={[s.track, { backgroundColor: tone.shape }]}>
              <View
                style={[
                  s.fill,
                  {
                    width: `${Math.max(0, Math.min(100, card.progress))}%`,
                    backgroundColor: tone.ink,
                  },
                ]}
              />
            </View>
            {card.progressLabel ? (
              <AppText variant="label" style={[s.days, { color: tone.ink }]}>
                {card.progressLabel}
              </AppText>
            ) : null}
          </View>
          {card.footLine ? (
            <View style={s.nextRow}>
              <AppText
                variant="caption"
                style={[s.next, { color: tone.soft }]}
                numberOfLines={1}
              >
                {card.footLine}
              </AppText>
              <View style={s.arrow}>
                <EventlyIcon name="arrow-right" size={16} color="#1b1438" />
              </View>
            </View>
          ) : null}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

/** A screen's deck entrance: bump this on focus and pass it to every card. */
export function useDeckEntrance(): [number, () => void] {
  const [key, setKey] = useState(0);
  return [key, () => setKey(k => k + 1)];
}

const lift = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: -6 },
  },
  android: { elevation: 6 },
  default: {},
}) as object;

const s = StyleSheet.create({
  wrap: { ...lift },
  /* Tuck under the card above, leaving its header and the top of its photo. */
  overlap: { marginTop: -OVERLAP },
  card: {
    height: DECK_CARD_HEIGHT,
    borderRadius: 32,
    overflow: 'hidden',
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s12,
    paddingHorizontal: spacing.s20,
    paddingTop: spacing.s20,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.85)',
  },
  headText: { flex: 1, minWidth: 0 },
  title: { ...typography.h3 },
  sub: { ...typography.caption, marginTop: 1 },
  corner: {
    alignSelf: 'flex-start',
    marginTop: 2,
    ...typography.label,
    ...fontWeights.semibold,
    maxWidth: '38%',
  },
  /* The big photo on a soft hill, centred — the next card cuts it off. */
  stage: { height: 150, alignItems: 'center', justifyContent: 'flex-end' },
  hill: {
    position: 'absolute',
    bottom: -40,
    width: 250,
    height: 150,
    borderTopLeftRadius: 125,
    borderTopRightRadius: 125,
  },
  hero: {
    width: 128,
    height: 128,
    borderRadius: 64,
    marginBottom: -12,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.9)',
  },
  foot: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.s20,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  track: { flex: 1, height: 6, borderRadius: 3, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 3 },
  days: { ...typography.label, ...fontWeights.bold },
  nextRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  next: { flex: 1, ...typography.caption, ...fontWeights.medium },
  arrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
});

export default DeckCard;
