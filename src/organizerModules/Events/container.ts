import { useCallback, useMemo, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useMyBookings } from './hooks';
import type {
  EventsFilter,
  EventsGroup,
  EventsRefine,
  EventsSections,
} from './types';
import {
  DEFAULT_REFINE,
  filterCounts,
  groupEvents,
  refineCount,
  visibleGroups,
} from './utils';

export interface EventsContainerResult extends EventsSections {
  filter: EventsFilter;
  setFilter: (filter: EventsFilter) => void;
  query: string;
  setQuery: (query: string) => void;
  /** The filter sheet's choices, and how many differ from the default. */
  refine: EventsRefine;
  setRefine: (refine: EventsRefine) => void;
  refineActive: number;
  /** The cards to draw for the current chip and search, in their groups. */
  groups: EventsGroup[];
  /** Events under each chip, after the search. */
  counts: Record<EventsFilter, number>;
  /** The organizer has at least one booking, of any kind. */
  hasAny: boolean;
  isLoading: boolean;
  isRefreshing: boolean;
  errorMessage: string | null;
  refresh: () => void;
}

/** The organizer's bookings, grouped; fetched again whenever the tab comes back. */
export function useEventsContainer(
  /** A search typed elsewhere (the Events tab's header) — wins over our own. */
  externalQuery?: string,
): EventsContainerResult {
  const bookings = useMyBookings();
  const [filter, setFilter] = useState<EventsFilter>('all');
  const [ownQuery, setQuery] = useState('');
  const query = externalQuery ?? ownQuery;
  const [refine, setRefine] = useState<EventsRefine>(DEFAULT_REFINE);
  const [pulling, setPulling] = useState(false);

  const sections = useMemo(() => groupEvents(bookings.data), [bookings.data]);
  const groups = useMemo(
    () => visibleGroups(sections, filter, query, refine),
    [sections, filter, query, refine],
  );
  const counts = useMemo(
    () => filterCounts(sections, query, refine),
    [sections, query, refine],
  );
  const hasAny =
    sections.awaiting.length + sections.upcoming.length + sections.past.length >
    0;

  const seen = useRef(false);
  const refetch = bookings.refetch;
  useFocusEffect(
    useCallback(() => {
      if (seen.current) refetch();
      seen.current = true;
    }, [refetch]),
  );

  const refresh = useCallback(() => {
    setPulling(true);
    refetch();
  }, [refetch]);
  if (pulling && !bookings.loading) setPulling(false);

  return {
    ...sections,
    filter,
    setFilter,
    query,
    setQuery,
    refine,
    setRefine,
    refineActive: refineCount(refine),
    groups,
    counts,
    hasAny,
    isLoading: bookings.loading && !bookings.data,
    isRefreshing: pulling,
    errorMessage:
      !bookings.data && bookings.error ? bookings.error.message : null,
    refresh,
  };
}
