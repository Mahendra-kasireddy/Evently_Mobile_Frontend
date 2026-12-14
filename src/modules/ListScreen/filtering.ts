import type { ListConfig, ListTile } from './types';

/** Chosen filter values ('any' = off) and the chosen sort. */
export interface ListFilterState {
  facets: Record<string, string>;
  sort: string;
}

export function initialFilters(config: ListConfig): ListFilterState {
  return {
    facets: Object.fromEntries(config.facets.map(f => [f.key, 'any'])),
    sort: config.sorts[0]?.key ?? '',
  };
}

export function filterCount(
  config: ListConfig,
  state: ListFilterState,
): number {
  const on = Object.values(state.facets).filter(v => v !== 'any').length;
  return on + (state.sort !== (config.sorts[0]?.key ?? '') ? 1 : 0);
}

/** "All" plus every value the tiles carry for a facet, A–Z. */
export function facetOptions(tiles: ListTile[], key: string) {
  const values = [
    ...new Set(tiles.map(t => t.facets[key]).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));
  return [
    { key: 'any', label: 'All' },
    ...values.map(v => ({ key: v, label: v })),
  ];
}

/** Search, filter, then sort. Missing sort values always go last. */
export function applyListFilters(
  tiles: ListTile[],
  query: string,
  config: ListConfig,
  state: ListFilterState,
): ListTile[] {
  const q = query.trim().toLowerCase();
  const kept = tiles.filter(t => {
    for (const [key, value] of Object.entries(state.facets)) {
      if (value !== 'any' && t.facets[key] !== value) return false;
    }
    return (
      !q || `${t.title} ${t.subtitle} ${t.searchText}`.toLowerCase().includes(q)
    );
  });
  const sort = config.sorts.find(s => s.key === state.sort) ?? config.sorts[0];
  if (!sort) return kept;
  const sign = sort.dir === 'asc' ? 1 : -1;
  return [...kept].sort((a, b) => {
    const va = a.sortBy[sort.field];
    const vb = b.sortBy[sort.field];
    if (va === undefined || vb === undefined) {
      return va === vb ? 0 : va === undefined ? 1 : -1;
    }
    if (typeof va === 'string' || typeof vb === 'string') {
      return String(va).localeCompare(String(vb)) * sign;
    }
    return (va - vb) * sign;
  });
}
