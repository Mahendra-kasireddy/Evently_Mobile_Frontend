import { artFor } from '../../Components/OccasionArt';
import { absoluteFileUrl } from '../../services/urls';
import { cleanTitle, dateParts, formatInr, serverArt } from '../Shared';
import { AWAITING, EVENTS_COPY as COPY, PAST, STATUS_LOOK } from './constants';
import type {
  EventItem,
  EventsFilter,
  EventsGroup,
  EventsRefine,
  EventsSections,
  OrganizerBookingDTO,
} from './types';

const DAY = 86_400_000;

function startOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** "Today", "Tomorrow", "In 12 days", "Yesterday", "3 days ago". */
export function whenLabel(iso: string | undefined, now = new Date()): string {
  if (!iso) return COPY.noDate;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return COPY.noDate;
  const days = Math.round((startOfDay(date) - startOfDay(now)) / DAY);
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days === -1) return 'Yesterday';
  return days > 0 ? `In ${days} days` : `${-days} days ago`;
}

/** "within 6h" / "within 2 days" — the time left to accept or decline. */
export function respondByLabel(
  iso: string | null,
  now = Date.now(),
): { text: string; urgent: boolean } | null {
  if (!iso) return null;
  const left = new Date(iso).getTime() - now;
  if (Number.isNaN(left)) return null;
  if (left <= 0) return { text: COPY.respondOverdue, urgent: true };
  const hours = Math.ceil(left / 3_600_000);
  const text =
    hours < 48 ? `within ${hours}h` : `within ${Math.round(hours / 24)} days`;
  return { text: COPY.respondIn(text), urgent: hours <= 12 };
}

export function mapEvent(b: OrganizerBookingDTO, now = new Date()): EventItem {
  const parts = dateParts(b.eventDate);
  const awaiting = AWAITING.includes(b.status);
  const respond = awaiting
    ? respondByLabel(b.organizerRespondBy, now.getTime())
    : null;
  const time = b.eventDate ? new Date(b.eventDate).getTime() : NaN;
  return {
    id: b.id,
    title: cleanTitle(b.title) || b.occasion || 'Event',
    occasion: b.occasion ?? '',
    art:
      serverArt(b.occasionArt) ??
      artFor(`${b.occasion ?? ''} ${b.title ?? ''}`),
    photoUri: absoluteFileUrl(b.occasionImageUrl),
    customerName: b.customer?.name ?? '',
    location: b.location,
    day: parts?.day ?? '',
    month: parts?.month ?? '',
    when: whenLabel(b.eventDate, now),
    status: STATUS_LOOK[b.status] ?? { label: b.status, tone: 'grey' },
    amount: formatInr(b.amount),
    amountValue: Number(b.amount) || 0,
    paid:
      b.paymentStatus === 'paid_in_full'
        ? COPY.paidInFull
        : b.paymentStatus === 'advance_paid'
        ? COPY.advancePaid
        : '',
    tasksDone: (b.tasks ?? []).filter(t => t.status === 'done').length,
    tasksTotal: (b.tasks ?? []).length,
    awaiting,
    respondBy: respond?.text ?? '',
    respondUrgent: respond?.urgent ?? false,
    past: PAST.includes(b.status),
    // Undated bookings go to the end of a list rather than the start.
    sortKey: Number.isNaN(time) ? Number.MAX_SAFE_INTEGER : time,
  };
}

const pastRank = (i: EventItem) =>
  i.sortKey === Number.MAX_SAFE_INTEGER ? -1 : i.sortKey;

/**
 * Three lists: bookings waiting on the organizer (soonest deadline first),
 * everything coming up (soonest first), and the past (most recent first).
 */
export function groupEvents(
  dtos: OrganizerBookingDTO[] | null,
  now = new Date(),
): EventsSections {
  const items = (dtos ?? []).map(b => mapEvent(b, now));
  const live = items.filter(i => !i.past);
  return {
    awaiting: live
      .filter(i => i.awaiting)
      .sort((a, b) => a.sortKey - b.sortKey),
    upcoming: live
      .filter(i => !i.awaiting)
      .sort((a, b) => a.sortKey - b.sortKey),
    // Most recent first; an undated one goes last here too.
    past: items.filter(i => i.past).sort((a, b) => pastRank(b) - pastRank(a)),
  };
}

/** Does this event match what was typed? Title, customer, place or occasion. */
export function matchesQuery(item: EventItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [item.title, item.customerName, item.location, item.occasion].some(
    field => (field ?? '').toLowerCase().includes(q),
  );
}

export const DEFAULT_REFINE: EventsRefine = { occasion: 'any', sort: 'date' };

/** How many filter-sheet choices differ from the default — for the icon's badge. */
export function refineCount(refine: EventsRefine): number {
  return (
    (refine.occasion !== DEFAULT_REFINE.occasion ? 1 : 0) +
    (refine.sort !== DEFAULT_REFINE.sort ? 1 : 0)
  );
}

/** Search and occasion together. */
function keep(item: EventItem, query: string, refine: EventsRefine): boolean {
  if (refine.occasion !== 'any' && item.art !== refine.occasion) return false;
  return matchesQuery(item, query);
}

/** A group's own order (by date, from groupEvents) unless an amount sort is chosen. */
function order(items: EventItem[], refine: EventsRefine): EventItem[] {
  if (refine.sort === 'amountHigh')
    return [...items].sort((a, b) => b.amountValue - a.amountValue);
  if (refine.sort === 'amountLow')
    return [...items].sort((a, b) => a.amountValue - b.amountValue);
  return items;
}

/** How many events sit under each chip, after the search and filter. */
export function filterCounts(
  sections: EventsSections,
  query: string,
  refine: EventsRefine = DEFAULT_REFINE,
): Record<EventsFilter, number> {
  const n = (items: EventItem[]) =>
    items.filter(i => keep(i, query, refine)).length;
  const awaiting = n(sections.awaiting);
  const upcoming = n(sections.upcoming);
  const past = n(sections.past);
  return { all: awaiting + upcoming + past, awaiting, upcoming, past };
}

/**
 * What the list shows for a chip, a search and the filter sheet: the matching
 * events in their groups, empty groups dropped. "All" keeps the order that
 * matters — what needs a yes first, then what is coming, then the past — with
 * headings; a single-group chip needs no heading.
 */
export function visibleGroups(
  sections: EventsSections,
  filter: EventsFilter,
  query: string,
  refine: EventsRefine = DEFAULT_REFINE,
): EventsGroup[] {
  const pick = (items: EventItem[]) =>
    order(
      items.filter(i => keep(i, query, refine)),
      refine,
    );
  const all: EventsGroup[] = [
    {
      key: 'awaiting',
      title: COPY.awaitingTitle,
      items: pick(sections.awaiting),
    },
    { key: 'upcoming', title: '', items: pick(sections.upcoming) },
    { key: 'past', title: COPY.pastTitle, items: pick(sections.past) },
  ];
  if (filter === 'all') return all.filter(g => g.items.length > 0);
  return all
    .filter(g => g.key === filter && g.items.length > 0)
    .map(g => ({ ...g, title: '' }));
}
