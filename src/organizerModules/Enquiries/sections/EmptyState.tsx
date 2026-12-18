import { OrgEmpty } from '../../Shared/ui';
import { ENQUIRIES_COPY as COPY } from '../constants';
import type { EnquiryFilter } from '../types';

/** Nothing under this filter, or nothing matching the search. */
export function EmptyState({
  filter,
  query,
  onClearSearch,
}: {
  filter: EnquiryFilter;
  query: string;
  onClearSearch: () => void;
}) {
  const searching = query.trim().length > 0;
  const copy = COPY.empty[filter];
  return searching ? (
    <OrgEmpty
      icon="magnify-close"
      title={COPY.noMatch(query.trim())}
      action={COPY.clearSearch}
      onAction={onClearSearch}
    />
  ) : (
    <OrgEmpty
      icon={filter === 'new' ? 'check-all' : 'inbox-outline'}
      title={copy.title}
      text={copy.body}
    />
  );
}

export default EmptyState;
