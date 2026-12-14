import { artFor } from './OccasionArt';

/** The deck screens' filters: occasion and order. */
export type DeckSort = 'soonest' | 'latest';
export interface DeckFilters {
  occasion: string; // 'any' or an art key
  sort: DeckSort;
}
export const DEFAULT_DECK_FILTERS: DeckFilters = {
  occasion: 'any',
  sort: 'soonest',
};

const OCCASION_LABEL: Record<string, string> = {
  wedding: 'Wedding',
  birthday: 'Birthday',
  housewarming: 'Housewarming',
  naming: 'Naming',
  anniversary: 'Anniversary',
  corporate: 'Corporate',
};

export function deckFilterCount(f: DeckFilters): number {
  return (f.occasion !== 'any' ? 1 : 0) + (f.sort !== 'soonest' ? 1 : 0);
}

/** "All" plus each occasion that actually appears in the list. */
export function occasionOptions(occasions: string[]) {
  const arts = [...new Set(occasions.map(o => artFor(o)))];
  return [
    { key: 'any', label: 'All' },
    ...arts.map(a => ({ key: a, label: OCCASION_LABEL[a] ?? a })),
  ];
}

export const SORT_OPTIONS = [
  { key: 'soonest', label: 'Soonest first' },
  { key: 'latest', label: 'Latest first' },
];

/**
 * Search, filter and order a deck's items. `text` gives the words a search
 * matches; `days` the days to go (null for no date — always last).
 */
export function applyDeckFilters<T>(
  items: T[],
  query: string,
  f: DeckFilters,
  pick: {
    occasion: (i: T) => string;
    text: (i: T) => string;
    days: (i: T) => number | null;
  },
): T[] {
  const q = query.trim().toLowerCase();
  const kept = items.filter(i => {
    if (f.occasion !== 'any' && artFor(pick.occasion(i)) !== f.occasion)
      return false;
    return !q || pick.text(i).toLowerCase().includes(q);
  });
  const rank = (i: T) => {
    const d = pick.days(i);
    return d == null ? Number.MAX_SAFE_INTEGER : d;
  };
  const none = Number.MAX_SAFE_INTEGER;
  return [...kept].sort((a, b) => {
    const ra = rank(a);
    const rb = rank(b);
    // Undated items go last in either order.
    if (ra === none || rb === none) return ra === rb ? 0 : ra === none ? 1 : -1;
    return f.sort === 'soonest' ? ra - rb : rb - ra;
  });
}
