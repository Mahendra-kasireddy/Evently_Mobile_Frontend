import { OrgEmpty } from '../../Shared/ui';
import { SUBVENDORS_COPY as COPY } from '../constants';

/**
 * No team yet: say what a team is for and offer the one next step. When a
 * category chip is what emptied the list, offer the way back instead.
 */
export function EmptyState({
  filtered,
  onInvite,
  onShowAll,
}: {
  filtered: boolean;
  onInvite: () => void;
  onShowAll: () => void;
}) {
  return (
    <OrgEmpty
      icon={filtered ? 'filter-variant-remove' : 'account-group-outline'}
      title={filtered ? COPY.emptyFilteredTitle : COPY.emptyTitle}
      text={filtered ? COPY.emptyFilteredBody : COPY.emptyBody}
      action={filtered ? COPY.showAll : COPY.invite}
      onAction={filtered ? onShowAll : onInvite}
    />
  );
}

export default EmptyState;
