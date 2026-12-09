import { FilterPills } from '../../Shared';
import { EVENTS_COPY as COPY } from '../constants';
import type { EventsFilter } from '../types';

const FILTERS: EventsFilter[] = ['all', 'awaiting', 'upcoming', 'past'];

/** All | Needs you | Upcoming | Past — the shared pill row, full width. */
export function FilterChips({
  filter,
  onChange,
}: {
  filter: EventsFilter;
  onChange: (filter: EventsFilter) => void;
}) {
  return (
    <FilterPills
      items={FILTERS.map(key => ({ key, label: COPY.filters[key] }))}
      value={filter}
      onChange={onChange}
      fill
      testIDPrefix="events-filter"
    />
  );
}

export default FilterChips;
