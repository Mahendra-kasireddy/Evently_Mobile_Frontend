import type { OccasionArtKey } from '../../Components/OccasionArt';

/*
 * `GET /booking/organizer/mine` as the organizer receives it, then the view
 * models the Events screen draws. Only the fields this screen reads are typed.
 */

export type BookingStatus =
  | 'pending'
  | 'awaiting_organizer'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'rejected'
  | 'expired';

export type PaymentStatus = 'unpaid' | 'advance_paid' | 'paid_in_full';

export interface OrganizerBookingDTO {
  id: string;
  title: string;
  occasion: string;
  /** The occasion's illustration, from the admin metadata (server ≥ occasion-look). */
  occasionArt?: string;
  /** The admin's photo for the occasion — '' or absent when there is none. */
  occasionImageUrl?: string;
  location: string;
  eventDate?: string;
  daysToGo: number;
  amount: number;
  advanceAmount: number;
  paymentStatus: PaymentStatus;
  /** Deadline to accept or decline; null once answered. */
  organizerRespondBy: string | null;
  status: BookingStatus;
  tasks: Array<{ id: string; status: 'todo' | 'in_progress' | 'done' }>;
  customer: { id: string; name: string } | null;
}

export type EventsView = 'upcoming' | 'past';

/** The chips under the search bar. */
export type EventsFilter = 'all' | 'awaiting' | 'upcoming' | 'past';

/** The filter sheet: which occasion, and the order inside each group. */
export type OccasionFilter = 'any' | OccasionArtKey;
export type EventsSort = 'date' | 'amountHigh' | 'amountLow';
export interface EventsRefine {
  occasion: OccasionFilter;
  sort: EventsSort;
}
export type StatusTone = 'amber' | 'green' | 'blue' | 'grey' | 'red';

export interface EventItem {
  id: string;
  title: string;
  /** The occasion as written ("Wedding", "Naming ceremony") — '' if none. */
  occasion: string;
  /** Which bundled photo the card shows when there is no admin photo. */
  art: OccasionArtKey;
  /** The admin's photo for this occasion, absolute — '' to use `art`. */
  photoUri: string;
  customerName: string;
  location: string;
  /** Date tile: '14' / 'NOV' — '' when the booking has no date yet. */
  day: string;
  month: string;
  /** "Today", "Tomorrow", "In 12 days", "3 days ago". */
  when: string;
  status: { label: string; tone: StatusTone };
  amount: string;
  /** The booking amount in rupees, for sorting. */
  amountValue: number;
  /** "Advance paid" / "Paid in full" — '' when nothing has been paid. */
  paid: string;
  tasksDone: number;
  tasksTotal: number;
  /** Waiting on this organizer to accept or decline. */
  awaiting: boolean;
  /** "Respond within 6h" — only while awaiting, '' otherwise. */
  respondBy: string;
  respondUrgent: boolean;
  /** Finished, cancelled, declined or expired — the Past list. */
  past: boolean;
  sortKey: number;
}

export interface EventsSections {
  awaiting: EventItem[];
  upcoming: EventItem[];
  past: EventItem[];
}

/** One titled run of cards on the screen. */
export interface EventsGroup {
  key: 'awaiting' | 'upcoming' | 'past';
  /** '' when the group needs no heading (a single-group view). */
  title: string;
  items: EventItem[];
}
