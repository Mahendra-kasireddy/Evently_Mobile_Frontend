import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, EventlyIcon } from '../../Components';
import { colors } from '../../theme';
import type { RootStackParamList } from '../../navigation/types';
import type { OrganizerDTO, PackageItemDTO } from '../Home/types';
import type { EventCard } from '../PublicEvents/types';
import { useWishlist } from '../Wishlist/store';
import { SEARCH_ACCENT, SEARCH_COPY as COPY } from './constants';
import { useSearchContainer } from './container';
import {
  addRecentEvent,
  addRecentOrganizer,
  addRecentTerm,
  clearRecentTerms,
  removeRecentTerm,
  useRecentSearches,
} from './recent';
import { FilterSheet } from './sections/FilterSheet';
import {
  EventSearchCard,
  ExpertCard,
  PackageSearchCard,
} from './sections/SearchCards';
import { styles as s } from './styles';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type SearchRouteProp = RouteProp<RootStackParamList, 'Search'>;

/** A section heading with an optional "See All". */
function SectionHead({
  title,
  action,
  onAction,
  testID,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
  testID?: string;
}) {
  return (
    <View style={s.sectionHead}>
      <AppText variant="h3" style={s.sectionTitle}>
        {title}
      </AppText>
      {action && onAction ? (
        <TouchableOpacity
          onPress={onAction}
          hitSlop={8}
          accessibilityRole="button"
          testID={testID}
        >
          <AppText variant="bodySmall" style={s.sectionLink}>
            {action}
          </AppText>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

/** Cards in a row that scrolls sideways. */
function Row({ children }: { children: ReactNode }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={s.row}
    >
      {children}
    </ScrollView>
  );
}

/**
 * Search: events, experts (organizers) and packages.
 *
 * Before anything is typed it shows what the customer searched lately — the
 * words as chips, then the events and experts they opened — or, with no
 * history yet, what is popular. As they type, results arrive in the same
 * cards: an Events row, an Experts row and a Packages row.
 */
export function SearchScreen() {
  const navigation = useNavigation<Nav>();
  const { params } = useRoute<SearchRouteProp>();
  const container = useSearchContainer();
  const recent = useRecentSearches();
  const wishlist = useWishlist();
  const [filtersOpen, setFiltersOpen] = useState(params?.openFilters === true);
  const { results, isLoading, errorMessage, isHome } = container;

  /* Whatever is in the box when the customer leaves is a search they ran:
     keep it, so the last few come back as Recent Search chips. */
  const queryRef = useRef(container.query);
  queryRef.current = container.query;
  useEffect(() => () => addRecentTerm(queryRef.current), []);

  /* Opening something from a search keeps the words, and the thing itself. */
  const remember = () => addRecentTerm(container.query);
  const openEvent = (event: EventCard) => {
    remember();
    addRecentEvent(event);
    navigation.navigate('PublicEventDetail', { eventId: event.id });
  };
  const openExpert = (organizer: OrganizerDTO) => {
    remember();
    addRecentOrganizer(organizer);
    navigation.navigate('Organizer', {
      organizerId: organizer.id,
      name: organizer.name,
    });
  };
  const openPackage = (item: PackageItemDTO) => {
    remember();
    navigation.navigate('Main', {
      screen: 'Plan',
      params: { occasionId: item.art },
    });
  };

  const eventCard = (event: EventCard) => (
    <EventSearchCard
      key={event.id}
      event={event}
      saved={wishlist.has('events', event.id)}
      onToggleSaved={() => wishlist.toggle('events', event.id)}
      onPress={() => openEvent(event)}
    />
  );
  const expertCard = (organizer: OrganizerDTO) => (
    <ExpertCard
      key={organizer.id}
      organizer={organizer}
      onPress={() => openExpert(organizer)}
    />
  );
  const packageCard = (item: PackageItemDTO) => (
    <PackageSearchCard
      key={item.id}
      item={item}
      saved={wishlist.has('packages', item.id)}
      onToggleSaved={() => wishlist.toggle('packages', item.id)}
      onPress={() => openPackage(item)}
    />
  );

  const bar = (
    <View style={s.bar}>
      <TouchableOpacity
        style={s.back}
        onPress={() => navigation.goBack()}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <EventlyIcon name="chevron-left" size={26} color={colors.text} />
      </TouchableOpacity>
      <View style={s.field}>
        <EventlyIcon name="magnify" size={17} color={colors.textMuted} />
        <TextInput
          style={s.input}
          value={container.query}
          onChangeText={container.setQuery}
          onSubmitEditing={() => {
            remember();
            container.runSearch();
          }}
          placeholder={COPY.placeholder}
          placeholderTextColor={colors.textMuted}
          returnKeyType="search"
          autoFocus={!params?.openFilters}
          accessibilityLabel={COPY.placeholder}
          testID="search-input"
        />
        {container.query ? (
          <TouchableOpacity
            onPress={() => container.setQuery('')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
          >
            <EventlyIcon
              name="close-circle"
              size={17}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        ) : null}
      </View>
      <TouchableOpacity
        style={s.filterButton}
        activeOpacity={0.85}
        onPress={() => setFiltersOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={
          container.activeFilterCount > 0
            ? `${COPY.filters}, ${container.activeFilterCount} set`
            : COPY.filters
        }
      >
        <EventlyIcon name="tune-variant" size={18} color={colors.onPrimary} />
        {container.activeFilterCount > 0 ? (
          <View style={s.filterBadge}>
            <AppText variant="label" style={s.filterBadgeText}>
              {container.activeFilterCount}
            </AppText>
          </View>
        ) : null}
      </TouchableOpacity>
    </View>
  );

  /* Nothing typed: recent searches, or what is popular. */
  const home = () => {
    const events = recent.events.length
      ? recent.events
      : container.discover.events;
    const experts = recent.organizers.length
      ? recent.organizers
      : container.discover.organizers;
    return (
      <ScrollView
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {recent.terms.length ? (
          <View style={s.section}>
            <SectionHead
              title={COPY.recentSearch}
              action={COPY.clearAll}
              onAction={clearRecentTerms}
              testID="recent-clear-all"
            />
            <View style={s.chips}>
              {recent.terms.map(term => (
                <View key={term} style={s.chip}>
                  <TouchableOpacity
                    onPress={() => container.setQuery(term)}
                    accessibilityRole="button"
                    accessibilityLabel={`Search ${term}`}
                  >
                    <AppText variant="bodySmall" style={s.chipText}>
                      {term}
                    </AppText>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => removeRecentTerm(term)}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel={`Remove ${term}`}
                  >
                    <EventlyIcon
                      name="close"
                      size={14}
                      color={colors.textMuted}
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {events.length ? (
          <View style={s.section}>
            <SectionHead
              title={
                recent.events.length ? COPY.recentEvents : COPY.popularEvents
              }
              action={COPY.seeAll}
              onAction={() => navigation.navigate('List', { kind: 'events' })}
              testID="search-events-see-all"
            />
            <Row>{events.map(e => eventCard(e))}</Row>
          </View>
        ) : null}

        {experts.length ? (
          <View style={s.section}>
            <SectionHead
              title={
                recent.organizers.length ? COPY.recentExperts : COPY.topExperts
              }
              action={COPY.seeAll}
              onAction={() =>
                navigation.navigate('List', { kind: 'organizers' })
              }
              testID="search-experts-see-all"
            />
            <Row>{experts.map(o => expertCard(o))}</Row>
          </View>
        ) : null}

        {!recent.terms.length && !events.length && !experts.length ? (
          <View style={s.centered}>
            <View style={s.centeredIcon}>
              <EventlyIcon name="magnify" size={28} color={SEARCH_ACCENT} />
            </View>
            <AppText variant="h2" style={s.emptyTitle}>
              {COPY.idleTitle}
            </AppText>
            <AppText variant="body" style={s.emptyBody}>
              {COPY.idleBody}
            </AppText>
          </View>
        ) : null}
      </ScrollView>
    );
  };

  /* Something typed or filtered: results. */
  const found = () => {
    const total =
      results.events.length +
      results.organizers.length +
      results.packages.length;
    if (isLoading && total === 0) {
      return (
        <View style={s.centered}>
          <ActivityIndicator size="large" color={SEARCH_ACCENT} />
        </View>
      );
    }
    if (errorMessage) {
      return (
        <View style={s.centered}>
          <AppText variant="h2" style={s.emptyTitle}>
            {COPY.errorTitle}
          </AppText>
          <AppText variant="body" style={s.errorText}>
            {errorMessage}
          </AppText>
          <TouchableOpacity
            style={s.retryButton}
            activeOpacity={0.8}
            onPress={container.runSearch}
            accessibilityRole="button"
          >
            <EventlyIcon name="refresh" size={16} color={SEARCH_ACCENT} />
            <AppText variant="caption" style={s.retryText}>
              {COPY.retry}
            </AppText>
          </TouchableOpacity>
        </View>
      );
    }
    if (total === 0) {
      return (
        <View style={s.centered}>
          <AppText variant="h2" style={s.emptyTitle}>
            {COPY.emptyTitle}
          </AppText>
          <AppText variant="body" style={s.emptyBody}>
            {COPY.emptyBody}
          </AppText>
        </View>
      );
    }

    return (
      <ScrollView
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {results.events.length ? (
          <View style={s.section}>
            <SectionHead title={COPY.events} />
            <Row>{results.events.map(e => eventCard(e))}</Row>
          </View>
        ) : null}
        {results.organizers.length ? (
          <View style={s.section}>
            <SectionHead title={COPY.experts} />
            <Row>{results.organizers.map(o => expertCard(o))}</Row>
          </View>
        ) : null}
        {results.packages.length ? (
          <View style={s.section}>
            <SectionHead title={COPY.packages} />
            <Row>{results.packages.map(p => packageCard(p))}</Row>
          </View>
        ) : null}
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      {bar}
      {isHome ? home() : found()}
      <FilterSheet
        visible={filtersOpen}
        filters={container.filters}
        occasions={container.occasions}
        cities={container.cities}
        onSelect={container.setFilter}
        onClear={container.clearFilters}
        onClose={() => setFiltersOpen(false)}
      />
    </SafeAreaView>
  );
}

export default SearchScreen;
