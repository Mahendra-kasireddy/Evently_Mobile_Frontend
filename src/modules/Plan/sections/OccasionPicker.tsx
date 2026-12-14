import { useEffect, useRef } from 'react';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';
import { EventlyIcon, AppText } from '../../../Components';
import { DEFAULT_OCCASION_TINT, OCCASION_TINT } from '../constants';
import { occasionPickerStyles as s } from '../styles';
import { colors } from '../../../theme';
import type { OccasionOption } from '../utils';

/** Card width plus the row's gap — how far one card moves the scroll. */
const CARD_STEP = 96 + 8;

interface OccasionPickerProps {
  occasions: OccasionOption[];
  selectedId: string;
  onSelect: (id: string) => void;
}

interface TileProps {
  label: string;
  icon: string;
  /** The admin's photo — drawn in place of the icon when there is one. */
  photoUri?: string;
  tint: { bg: string; fg: string };
  isSelected: boolean;
  onPress: () => void;
}

/** A light tile: tinted round icon (or photo), name, and a radio. */
function Tile({
  label,
  icon,
  photoUri = '',
  tint,
  isSelected,
  onPress,
}: TileProps) {
  return (
    <TouchableOpacity
      style={[s.card, isSelected && s.cardSelected]}
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={label}
    >
      <View style={[s.radio, isSelected && s.radioOn]}>
        {isSelected ? (
          <EventlyIcon name="check" size={11} color={colors.onPrimary} />
        ) : null}
      </View>
      {photoUri ? (
        <Image
          source={{ uri: photoUri }}
          style={[s.photoCircle, isSelected && s.photoCircleOn]}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
      ) : (
        <View style={[s.iconCircle, { backgroundColor: tint.bg }]}>
          <EventlyIcon name={icon} size={22} color={tint.fg} />
        </View>
      )}
      <AppText
        variant="label"
        style={[s.label, isSelected && s.labelSelected]}
        numberOfLines={1}
      >
        {label}
      </AppText>
    </TouchableOpacity>
  );
}

function tintFor(id: string) {
  return OCCASION_TINT[id] ?? DEFAULT_OCCASION_TINT;
}

/**
 * Every occasion, in one row that scrolls sideways. The row snaps tile by
 * tile, so it never rests on a half-cut tile; picking one (or opening with
 * one already picked) scrolls it fully into view.
 */
export function OccasionPicker({
  occasions,
  selectedId,
  onSelect,
}: OccasionPickerProps) {
  const scrollRef = useRef<ScrollView>(null);
  const selectedIndex = occasions.findIndex(o => o.id === selectedId);
  const scrolledRef = useRef(false);

  /* Brings a tile fully into view, with the one before it still showing on
     the left so the row reads as scrollable both ways. */
  const scrollToIndex = (index: number, animated: boolean) =>
    scrollRef.current?.scrollTo({
      x: Math.max(0, index - 1) * CARD_STEP,
      animated,
    });

  useEffect(() => {
    if (scrolledRef.current || selectedIndex < 2) return;
    scrolledRef.current = true;
    scrollToIndex(selectedIndex, false);
  }, [selectedIndex]);

  const choose = (id: string, index: number) => {
    scrolledRef.current = true;
    onSelect(id);
    scrollToIndex(index, true);
  };

  return (
    <View style={s.section}>
      <AppText variant="h2" style={s.sectionTitle}>
        What are we celebrating?
      </AppText>
      <AppText variant="caption" style={s.sectionSubtitle}>
        Choose the occasion for your event
      </AppText>

      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={s.row}
        contentContainerStyle={s.rowContent}
        decelerationRate="fast"
        snapToInterval={CARD_STEP}
        snapToAlignment="start"
        testID="occasion-row"
      >
        {occasions.map((occasion, index) => (
          <Tile
            key={occasion.id}
            label={occasion.label}
            icon={occasion.icon}
            photoUri={occasion.photoUri}
            tint={tintFor(occasion.id)}
            isSelected={occasion.id === selectedId}
            onPress={() => choose(occasion.id, index)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

export default OccasionPicker;
