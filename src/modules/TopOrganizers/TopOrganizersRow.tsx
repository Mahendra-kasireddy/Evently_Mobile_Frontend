import { ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { useAsync } from '../../hooks/useAsync';
import { SectionHead } from '../Home/sections/SectionHead';
import { fetchTopOrganizers } from './services';
import { screenStyles as s } from './styles';
import { TopOrganizerCard } from './TopOrganizerCard';

const load = () => fetchTopOrganizers(10);

/**
 * Home's "Top Organizers": the best-ranked organizers anywhere, in one row
 * that scrolls sideways, with "See all" for the full grid. Draws nothing
 * while loading, on an error, or when there is nobody to show.
 */
export function TopOrganizersRow({
  onPressOrganizer,
  onPressSeeAll,
  style,
}: {
  /** The section's spacing — applied only when there is something to show. */
  style?: StyleProp<ViewStyle>;
  onPressOrganizer: (organizerId: string) => void;
  onPressSeeAll: () => void;
}) {
  const { data } = useAsync(load, []);
  const items = data ?? [];
  if (items.length === 0) return null;
  return (
    <View style={style}>
      <SectionHead
        title="Top Organizers"
        actionLabel="See all"
        onPressAction={onPressSeeAll}
        testID="top-organizers-see-all"
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={s.rowScroll}
        contentContainerStyle={s.row}
      >
        {items.map(o => (
          <TopOrganizerCard
            key={o.id}
            organizer={o}
            layout="row"
            onPress={() => onPressOrganizer(o.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

export default TopOrganizersRow;
