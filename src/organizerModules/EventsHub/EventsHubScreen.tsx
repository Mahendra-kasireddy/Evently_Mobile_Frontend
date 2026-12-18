import { useCallback, useEffect, useState } from 'react';
import { Keyboard, Pressable, StatusBar, View } from 'react-native';
import {
  useNavigation,
  useRoute,
  type RouteProp,
} from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../Components';
import type { OrganizerTabParamList } from '../../navigation/types';
import { EnquiriesScreen } from '../Enquiries';
import { EventsScreen } from '../Events';
import { ORG_PAPER } from '../Events/design';
import { SearchHeader } from '../Events/sections/SearchHeader';
import { styles as s } from './styles';

type Side = 'enquiries' | 'events';
const SIDES: Array<{ key: Side; label: string; placeholder: string }> = [
  { key: 'enquiries', label: 'Enquiries', placeholder: 'Search enquiries' },
  { key: 'events', label: 'Events', placeholder: 'Search events' },
];

/**
 * The Events tab: one fixed header — back, search, filter — then Enquiries |
 * Events as underlined tabs, and the chosen list below.
 *
 * The search and the filter button belong to the header and work on
 * whichever side is showing (each side keeps its own filters; the search is
 * shared). A side stays mounted once opened, so switching back keeps its
 * scroll. `view` in the route params picks the side (Home's links use it).
 */
export function EventsHubScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<OrganizerTabParamList, 'OrgEvents'>>();
  const asked = route.params?.view;
  const [side, setSide] = useState<Side>(asked ?? 'enquiries');
  const [opened, setOpened] = useState<Record<Side, boolean>>({
    enquiries: side === 'enquiries',
    events: side === 'events',
  });
  const [query, setQuery] = useState('');
  const [sheet, setSheet] = useState<Side | null>(null);
  const [filters, setFilters] = useState<Record<Side, number>>({
    enquiries: 0,
    events: 0,
  });

  const show = useCallback((next: Side) => {
    setSide(next);
    setOpened(prev => (prev[next] ? prev : { ...prev, [next]: true }));
  }, []);

  // A link elsewhere asked for one side (e.g. Home's "1 enquiry to quote").
  useEffect(() => {
    if (asked) show(asked);
  }, [asked, route.params, show]);

  const countEnquiries = useCallback(
    (n: number) =>
      setFilters(f => (f.enquiries === n ? f : { ...f, enquiries: n })),
    [],
  );
  const countEvents = useCallback(
    (n: number) => setFilters(f => (f.events === n ? f : { ...f, events: n })),
    [],
  );
  const closeSheet = useCallback(() => setSheet(null), []);

  const current = SIDES.find(x => x.key === side) ?? SIDES[0];

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={ORG_PAPER.canvas} />

      <SearchHeader
        query={query}
        onQuery={setQuery}
        placeholder={current.placeholder}
        onBack={() => {
          Keyboard.dismiss();
          if (navigation.canGoBack()) navigation.goBack();
        }}
        onFilter={() => {
          Keyboard.dismiss();
          setSheet(side);
        }}
        activeFilters={filters[side]}
      />

      <View style={s.tabs} accessibilityRole="tablist">
        {SIDES.map(x => {
          const on = x.key === side;
          return (
            <Pressable
              key={x.key}
              style={s.tab}
              onPress={() => show(x.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              testID={`events-hub-${x.key}`}
            >
              <AppText variant="body" style={[s.tabText, on && s.tabTextOn]}>
                {x.label}
              </AppText>
              <View style={[s.underline, on && s.underlineOn]} />
            </Pressable>
          );
        })}
      </View>

      {opened.enquiries ? (
        <View style={[s.pane, side !== 'enquiries' && s.hidden]}>
          <EnquiriesScreen
            embedded
            query={query}
            sheetOpen={sheet === 'enquiries'}
            onSheetClose={closeSheet}
            onFilterCount={countEnquiries}
          />
        </View>
      ) : null}
      {opened.events ? (
        <View style={[s.pane, side !== 'events' && s.hidden]}>
          <EventsScreen
            embedded
            query={query}
            sheetOpen={sheet === 'events'}
            onSheetClose={closeSheet}
            onFilterCount={countEvents}
          />
        </View>
      ) : null}
    </SafeAreaView>
  );
}

export default EventsHubScreen;
