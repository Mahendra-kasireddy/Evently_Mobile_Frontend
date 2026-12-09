import { Pressable, TextInput, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { appHeaderStyles } from '../../../Components/styles';
import { colors, layout } from '../../../theme';
import { EVENTS_COPY as COPY } from '../constants';
import { ORG_INK, SEARCH_LOOK } from '../design';
import { headerStyles as s } from '../styles';

/**
 * The Events header: the app's usual back chevron (same size, colour and
 * touch target as AppHeader), the search bar in place of the title, and the
 * filter button beside it. Nothing else — the tab bar already says where you are.
 */
export function SearchHeader({
  query,
  onQuery,
  onBack,
  onFilter,
  activeFilters,
  placeholder = COPY.searchPlaceholder,
}: {
  query: string;
  onQuery: (query: string) => void;
  /** Left out when the header has no back button (inside the Events tab). */
  onBack?: () => void;
  onFilter: () => void;
  /** Filter-sheet choices in force — the icon fills and shows the number. */
  activeFilters: number;
  placeholder?: string;
}) {
  const filtered = activeFilters > 0;
  return (
    <View style={s.row}>
      {onBack ? (
        <Pressable
          onPress={onBack}
          style={({ pressed }) => [
            appHeaderStyles.backButton,
            pressed && appHeaderStyles.backButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={COPY.back}
          testID="events-back"
        >
          <EventlyIcon
            name="chevron-left"
            size={layout.backIcon}
            color={colors.text}
          />
        </Pressable>
      ) : null}

      <View style={s.search}>
        <EventlyIcon name="magnify" size={20} color={ORG_INK.inkSoft} />
        <TextInput
          style={s.input}
          value={query}
          onChangeText={onQuery}
          placeholder={placeholder}
          placeholderTextColor={ORG_INK.inkFaint}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          accessibilityLabel={placeholder}
          testID="events-search"
        />
        {query ? (
          <Pressable
            onPress={() => onQuery('')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={COPY.clearSearch}
          >
            <EventlyIcon
              name="close-circle"
              size={18}
              color={ORG_INK.inkFaint}
            />
          </Pressable>
        ) : null}
      </View>

      <Pressable
        onPress={onFilter}
        style={({ pressed }) => [
          s.filter,
          filtered && s.filterOn,
          pressed && s.pressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={COPY.filterButton}
        accessibilityState={{ selected: filtered }}
        testID="events-filter-button"
      >
        <EventlyIcon
          name="filter-variant"
          size={21}
          color={filtered ? SEARCH_LOOK.chipOnText : ORG_INK.ink}
        />
        {filtered ? (
          <View style={s.filterBadge}>
            <AppText variant="label" style={s.filterBadgeText}>
              {activeFilters}
            </AppText>
          </View>
        ) : null}
      </Pressable>
    </View>
  );
}

export default SearchHeader;
