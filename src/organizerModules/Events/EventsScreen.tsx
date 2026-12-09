import { useEffect, useState, type ReactNode } from 'react';
import {
  Keyboard,
  RefreshControl,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';
import type { CompositeNavigationProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppText,
  EventlyButton,
  FadeInUp,
  ThinkingOrbs,
} from '../../Components';
import type {
  OrganizerTabParamList,
  RootStackParamList,
} from '../../navigation/types';
import { EVENTS_COPY as COPY } from './constants';
import { useEventsContainer } from './container';
import { ORG_ACCENT, ORG_ORB_COLORS, ORG_PAPER } from './design';
import { EmptyState, type EmptyKind } from './sections/EmptyState';
import { EventCard } from './sections/EventCard';
import { FilterChips } from './sections/FilterChips';
import { FilterSheet } from './sections/FilterSheet';
import { SearchHeader } from './sections/SearchHeader';
import { styles as s } from './styles';
import type { EventItem } from './types';
import { DEFAULT_REFINE } from './utils';

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<OrganizerTabParamList, 'OrgEvents'>,
  NativeStackNavigationProp<RootStackParamList>
>;

/**
 * The organizer's events.
 *
 * A back button and a search bar on top, then All | Needs you | Upcoming |
 * Past chips, and the events as photo cards. (Calendar, sub-vendors and
 * tickets live in the Profile menu.) "All" leads with the paid bookings still waiting for
 * a yes or no, then what is coming up, then the past.
 */
export function EventsScreen({
  embedded = false,
  query,
  sheetOpen: externalSheet = false,
  onSheetClose,
  onFilterCount,
}: {
  /** Drawn inside the Events tab: no safe area, and the tab's header on top. */
  embedded?: boolean;
  /** The tab header's search. */
  query?: string;
  /** The tab header's filter button opened the sheet. */
  sheetOpen?: boolean;
  onSheetClose?: () => void;
  /** How many filters are on, for the header's badge. */
  onFilterCount?: (n: number) => void;
} = {}) {
  const navigation = useNavigation<Nav>();
  const e = useEventsContainer(embedded ? query ?? '' : undefined);
  const [ownSheet, setSheetOpen] = useState(false);
  const sheetOpen = embedded ? externalSheet : ownSheet;
  const closeSheet = () => (embedded ? onSheetClose?.() : setSheetOpen(false));
  useEffect(() => {
    onFilterCount?.(e.refineActive);
  }, [e.refineActive, onFilterCount]);

  const goBack = () => {
    Keyboard.dismiss();
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('OrgHome');
  };
  const openEvent = (item: EventItem) =>
    navigation.navigate('OrganizerEvent', {
      bookingId: item.id,
      title: item.title,
    });
  const frame = (body: ReactNode) => {
    const inner = (
      <>
        {embedded ? null : (
          <SearchHeader
            query={e.query}
            onQuery={e.setQuery}
            onBack={goBack}
            onFilter={() => {
              Keyboard.dismiss();
              setSheetOpen(true);
            }}
            activeFilters={e.refineActive}
          />
        )}
        {body}
        <FilterSheet
          visible={sheetOpen}
          filter={e.filter}
          refine={e.refine}
          onRefine={e.setRefine}
          counts={e.counts}
          onClose={closeSheet}
        />
      </>
    );
    return embedded ? (
      <View style={s.embedded}>{inner}</View>
    ) : (
      <SafeAreaView style={s.container} edges={['top']}>
        <StatusBar barStyle="dark-content" backgroundColor={ORG_PAPER.canvas} />
        {inner}
      </SafeAreaView>
    );
  };

  if (e.isLoading) {
    return frame(
      <View style={s.centered}>
        <ThinkingOrbs size={56} colors={ORG_ORB_COLORS} label={COPY.loading} />
        <AppText variant="body" style={s.muted}>
          {COPY.loading}
        </AppText>
      </View>,
    );
  }

  if (e.errorMessage) {
    return frame(
      <View style={s.centered}>
        <AppText variant="h3" style={s.title}>
          {COPY.error}
        </AppText>
        <AppText variant="body" style={s.muted}>
          {e.errorMessage}
        </AppText>
        <EventlyButton
          title={COPY.retry}
          onPress={e.refresh}
          accentColor={ORG_ACCENT.saffron}
        />
      </View>,
    );
  }

  const searching = e.query.trim().length > 0;
  const narrowed = searching || e.refineActive > 0;
  const emptyKind: EmptyKind = narrowed
    ? 'noMatch'
    : e.filter === 'past'
    ? 'past'
    : 'upcoming';
  const onEmptyAction = () => {
    if (emptyKind !== 'noMatch')
      return navigation.navigate('OrgEvents', { view: 'enquiries' });
    e.setQuery('');
    e.setRefine(DEFAULT_REFINE);
  };

  return frame(
    <>
      <View>
        <FilterChips filter={e.filter} onChange={e.setFilter} />
      </View>
      <ScrollView
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        refreshControl={
          <RefreshControl
            refreshing={e.isRefreshing}
            onRefresh={e.refresh}
            tintColor={ORG_ACCENT.saffron}
            colors={[ORG_ACCENT.saffron]}
          />
        }
      >
        {e.groups.length === 0 ? (
          <EmptyState
            kind={emptyKind}
            query={e.query}
            onAction={onEmptyAction}
          />
        ) : (
          e.groups.map(group => (
            <View key={group.key} style={s.section}>
              {group.title ? (
                <View style={s.sectionHead}>
                  <View style={s.sectionTitleRow}>
                    <AppText
                      variant="h3"
                      style={[
                        s.sectionTitle,
                        group.key === 'awaiting' && s.urgentTitle,
                      ]}
                    >
                      {group.title}
                    </AppText>
                    {group.key === 'awaiting' ? (
                      <View style={s.countBubble}>
                        <AppText variant="label" style={s.countText}>
                          {group.items.length}
                        </AppText>
                      </View>
                    ) : null}
                  </View>
                  {group.key === 'awaiting' ? (
                    <AppText variant="caption" style={s.sectionHint}>
                      {COPY.awaitingHint(group.items.length)}
                    </AppText>
                  ) : null}
                </View>
              ) : null}
              {group.items.map((item, i) => (
                <FadeInUp key={item.id} delay={Math.min(i, 6) * 50}>
                  <EventCard item={item} onOpen={() => openEvent(item)} />
                </FadeInUp>
              ))}
            </View>
          ))
        )}
      </ScrollView>
    </>,
  );
}

export default EventsScreen;
