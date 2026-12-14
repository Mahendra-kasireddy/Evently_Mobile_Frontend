import { ScrollView, View } from 'react-native';
import {
  AppText,
  GradientFill,
  OccasionArt,
  PressableScale,
  RevealImage,
} from '../../../Components';
import {
  OCCASION_TILE_GRADIENT,
  OCCASION_TINT,
  SECTION_TONE_GRADIENT,
} from '../constants';
import {
  OCCASION_ROW_STEP,
  OCCASION_TILE_ART,
  occasionGridStyles as s,
} from '../styles';
import type { OccasionTile, OccasionsViewModel } from '../types';
import { SectionHead } from './SectionHead';

interface OccasionGridProps {
  data: OccasionsViewModel;
  onPressOccasion: (occasionId: string) => void;
  /** "See all" beside the heading — every occasion, in the List screen. */
  onPressSeeAll?: () => void;
}

/**
 * One occasion: an illustrated tile, and its name under it.
 *
 * The organizer's own photograph when there is one, and the app's per-occasion
 * drawing when there is not — never a blank square. At this size the drawing
 * does the work a monochrome pictogram cannot: telling "ceremony" from
 * "reception" at a glance is the whole job of the tile.
 */
function Tile({ tile, onPress }: { tile: OccasionTile; onPress: () => void }) {
  /* Each occasion's own colour. A grid of six identical cream squares is read
     label by label; six colours are scanned. */
  const tint = OCCASION_TINT[tile.art];

  return (
    <PressableScale
      style={s.tile}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={
        tile.note ? `${tile.label}. ${tile.note}.` : tile.label
      }
    >
      <View
        style={[
          s.tileArt,
          /* The photograph, when the organizer has one, keeps its own colours —
             a wash under a picture only muddies it. */
          tile.photoUrl ? null : { backgroundColor: tint.bg },
        ]}
      >
        {tile.photoUrl ? (
          /* An organizer's upload: it develops in rather than popping. */
          <RevealImage
            source={{ uri: tile.photoUrl }}
            style={s.tilePhoto}
            tint={tint.bg}
            fallback={
              <OccasionArt
                art={tile.art}
                width={OCCASION_TILE_ART}
                height={OCCASION_TILE_ART}
              />
            }
          />
        ) : (
          <>
            <GradientFill
              colors={OCCASION_TILE_GRADIENT[tile.art]}
              direction="diagonal"
            />
            <View style={s.tileShine} pointerEvents="none" />
            <OccasionArt
              art={tile.art}
              width={OCCASION_TILE_ART}
              height={OCCASION_TILE_ART}
            />
          </>
        )}
      </View>
      {/*
        Two lines, not one. "Housewarming" and "Naming ceremony" do not fit a
        quarter of a phone on one line, and ellipsising them to "Naming…"
        leaves the customer guessing at half the grid.
      */}
      <AppText variant="label" style={s.tileLabel} numberOfLines={2}>
        {tile.label}
      </AppText>
    </PressableScale>
  );
}

/**
 * "Plan any celebration" — the occasions as one row that scrolls sideways,
 * with "See all" for the full list.
 *
 * One row keeps the section short however many occasions the admin adds;
 * the rest are a swipe away, or all of them in the List screen.
 *
 * The earned line each tile used to carry — "Most planned", or the lowest
 * price an organizer actually published — has no room at this size and is
 * kept for the screen reader rather than invented somewhere else.
 */
export function OccasionGrid({
  data,
  onPressOccasion,
  onPressSeeAll,
}: OccasionGridProps) {
  if (data.items.length === 0) return null;

  return (
    <View>
      <SectionHead
        title={data.title}
        tone={SECTION_TONE_GRADIENT.occasions}
        actionLabel={onPressSeeAll ? 'See all' : undefined}
        onPressAction={onPressSeeAll}
        testID="occasions-see-all"
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={s.scroll}
        contentContainerStyle={s.row}
        decelerationRate="fast"
        snapToInterval={OCCASION_ROW_STEP}
        snapToAlignment="start"
      >
        {data.items.map(tile => (
          <Tile
            key={tile.id}
            tile={tile}
            onPress={() => onPressOccasion(tile.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

export default OccasionGrid;
