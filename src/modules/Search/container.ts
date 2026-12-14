import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAsync } from '../../hooks/useAsync';
import type { OrganizerDTO } from '../Home/types';
import { browseEvents } from '../PublicEvents/services';
import type { EventCard } from '../PublicEvents/types';
import { BUDGET_CEILINGS, NO_FILTERS } from './constants';
import { fetchCities, fetchOccasions, search } from './services';
import type { SearchFilters } from './types';
import type { PackageItemDTO } from '../Home/types';

export interface SearchResults {
  events: EventCard[];
  organizers: OrganizerDTO[];
  packages: PackageItemDTO[];
}

const EMPTY: SearchResults = { events: [], organizers: [], packages: [] };

/** Long enough to skip the keystrokes of a word being typed, short enough to feel live. */
const TYPING_DEBOUNCE_MS = 350;

export interface SearchContainerResult {
  query: string;
  setQuery: (value: string) => void;
  filters: SearchFilters;
  setFilter: (key: keyof SearchFilters, value: string) => void;
  clearFilters: () => void;
  /** How many filters are set — the badge on the filter button. */
  activeFilterCount: number;
  /** Nothing typed and no filter: the screen shows recent searches. */
  isHome: boolean;
  results: SearchResults;
  isLoading: boolean;
  errorMessage: string | null;
  runSearch: () => void;
  occasions: Array<{ id: string; label: string }>;
  cities: string[];
  /** For an empty "recent" section: what is popular instead. */
  discover: SearchResults;
}

/** Popular events and top experts — shown before the customer has history. */
async function fetchDiscover(): Promise<SearchResults> {
  const [events, found] = await Promise.all([
    browseEvents({ sort: 'popular', limit: 8 }).catch(() => [] as EventCard[]),
    search({
      q: '',
      occasion: '',
      city: '',
      maxBudget: null,
      kind: 'organizers',
    })
      .then(r => r.organizers ?? [])
      .catch(() => [] as OrganizerDTO[]),
  ]);
  return { events, organizers: found.slice(0, 10), packages: [] };
}

/**
 * Search across events, experts (organizers) and packages.
 *
 * Packages and organizers come from `/search` with the filters; events come
 * from the public event catalogue with the same words (and the city filter).
 * Searches as the customer types; the latest request always wins.
 */
export function useSearchContainer(): SearchContainerResult {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilters>(NO_FILTERS);
  const [results, setResults] = useState<SearchResults>(EMPTY);
  const [isLoading, setLoading] = useState(false);
  const [errorMessage, setError] = useState<string | null>(null);

  const occasions = useAsync(fetchOccasions, []);
  const cities = useAsync(fetchCities, []);
  const discover = useAsync(fetchDiscover, []);

  const activeFilterCount = useMemo(
    () => Object.values(filters).filter(Boolean).length,
    [filters],
  );
  const isHome = !query.trim() && activeFilterCount === 0;

  const runId = useRef(0);
  const run = useCallback((next: { query: string; filters: SearchFilters }) => {
    const q = next.query.trim();
    const filtered = Object.values(next.filters).some(Boolean);
    const id = ++runId.current;
    if (!q && !filtered) {
      setResults(EMPTY);
      setLoading(false);
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);
    const ceiling = BUDGET_CEILINGS.find(b => b.key === next.filters.maxBudget);

    Promise.all([
      search({
        q,
        occasion: next.filters.occasion,
        city: next.filters.city,
        maxBudget: ceiling?.value ?? null,
        kind: 'all',
      }),
      browseEvents({
        q: q || undefined,
        city: next.filters.city || undefined,
        sort: 'soon',
        limit: 20,
      }),
    ])
      .then(([catalogue, events]) => {
        if (id !== runId.current) return;
        setResults({
          events,
          organizers: catalogue.organizers ?? [],
          packages: catalogue.packages ?? [],
        });
        setLoading(false);
      })
      .catch((err: { message?: string }) => {
        if (id !== runId.current) return;
        setResults(EMPTY);
        setError(err?.message ?? 'Something went wrong.');
        setLoading(false);
      });
  }, []);

  const runSearch = useCallback(
    () => run({ query, filters }),
    [run, query, filters],
  );

  /* Search as the customer types; filters re-run from their setters. */
  const latest = useRef({ filters });
  latest.current = { filters };
  useEffect(() => {
    const id = setTimeout(
      () => run({ query, ...latest.current }),
      query.trim() ? TYPING_DEBOUNCE_MS : 0,
    );
    return () => clearTimeout(id);
  }, [query, run]);

  const setFilter = useCallback(
    (key: keyof SearchFilters, value: string) => {
      // Tapping the chosen option again clears it, so a filter is never a trap.
      const next = { ...filters, [key]: filters[key] === value ? '' : value };
      setFilters(next);
      run({ query, filters: next });
    },
    [filters, run, query],
  );

  const clearFilters = useCallback(() => {
    setFilters(NO_FILTERS);
    run({ query, filters: NO_FILTERS });
  }, [run, query]);

  return {
    query,
    setQuery,
    filters,
    setFilter,
    clearFilters,
    activeFilterCount,
    isHome,
    results,
    isLoading,
    errorMessage,
    runSearch,
    occasions: occasions.data ?? [],
    cities: cities.data ?? [],
    discover: discover.data ?? EMPTY,
  };
}
