import { absoluteFileUrl } from '../../services/urls';
import { artFor } from '../../Components';
import {
  PAYMENT_STATUS_LABEL,
  TASK_STATUS_LABEL,
  WORKSPACE_COPY,
  WORKSPACE_STATUS_LABEL,
} from './constants';
import type {
  BookingDetailDTO,
  TaskStatus,
  WorkspaceFact,
  WorkspaceTask,
  WorkspaceTimelineEntry,
  WorkspaceViewModel,
} from './types';

/** "12 December 2026" — the spelling used elsewhere in the app. */
function dateLabel(value: string | null | undefined): string {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** "12 Dec 2026, 14:30" — for timeline entries, where the time matters. */
function dateTimeLabel(value: string | null | undefined): string {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })}, ${d.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;
}

/**
 * Indian-format currency, e.g. ₹1,20,000. Returns '' for a missing amount so
 * the row is dropped rather than showing ₹0 for a figure nobody has set.
 */
export function formatINR(amount: number | undefined): string {
  if (!Number.isFinite(amount) || (amount as number) <= 0) return '';
  return `₹${Math.round(amount as number).toLocaleString('en-IN')}`;
}

function titleize(value: string): string {
  const t = (value ?? '').trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : '';
}

/*
 * The date a booking's stored title carries, taken back off it.
 *
 * The backend names a booking by occasion and date — "Corporate 2026-09-29" —
 * which is a sensible row in a list and the wrong heading here: the screen
 * already prints the date twice under it, in full and on the chip. This is a
 * fallback only; a booking that knows its occasion is titled by that.
 */
function nameOnly(value: string): string {
  const trimmed = (value ?? '').trim();
  const stripped = trimmed
    // "… 2026-09-29"
    .replace(/[\s·,–—-]*\d{4}-\d{2}-\d{2}$/, '')
    // "… · 5 Sept 2026" / "… , 5 September 2026"
    .replace(/[\s·,–—-]+\d{1,2}(st|nd|rd|th)?\s+[A-Za-z]{3,9}\.?\s+\d{4}$/, '')
    // "… 29/09/2026"
    .replace(/[\s·,–—-]*\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}$/, '')
    .trim();
  // Never hand back nothing: a title that was only a date keeps its own words.
  return stripped || trimmed;
}

const TASK_STATUSES: TaskStatus[] = [
  'pending',
  'in_progress',
  'done',
  'blocked',
];

/**
 * The booking as the workspace screen renders it.
 *
 * Every value comes from GET /booking/:id. A field the booking does not carry
 * produces no row at all — the facts list, the payment lines and the task
 * meta are each filtered — rather than a row reading "—" or "₹0", which the
 * customer would read as a real figure.
 */
/**
 * The banner's illustration, matched from the occasion the booking was made
 * for. Anything unrecognised falls back rather than indexing the gradient map
 * to undefined.
 */
/* Moved to Components/OccasionArt, beside the key type and the drawings it
   chooses between — the brief needs it too now. Re-exported so this module's
   own callers are unchanged. */
export { artFor };

/** "5 September 2026" -> { month: 'SEP', day: '5' }, for the date chip. */
export function chipFor(label: string): { month: string; day: string } | null {
  const parts = (label ?? '').trim().split(/\s+/);
  if (parts.length < 2) return null;
  const day = parts[0].replace(/\D/g, '');
  const month = parts[1].slice(0, 3).toUpperCase();
  return day && month.length === 3 ? { month, day } : null;
}

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

/**
 * "Friday, 12:00 PM" for the line under the date. The time is left off when
 * the booking was stored as a bare date (local midnight), rather than claiming
 * the event starts at 12:00 AM.
 */
export function dateDetailFor(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const day = WEEKDAYS[d.getDay()];
  const h = d.getHours();
  const m = d.getMinutes();
  if (h === 0 && m === 0) return day;
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${day}, ${hour12}:${String(m).padStart(2, '0')} ${
    h < 12 ? 'AM' : 'PM'
  }`;
}

export function mapWorkspace(dto: BookingDetailDTO): WorkspaceViewModel {
  const occasion = titleize(dto.occasion);
  const eventDate = dateLabel(dto.eventDate);

  const facts: WorkspaceFact[] = [
    { icon: 'calendar-blank-outline', label: 'When', value: eventDate },
    { icon: 'map-marker-outline', label: 'Where', value: dto.location ?? '' },
    {
      icon: 'account-tie-outline',
      label: 'Organizer',
      value: dto.organizer?.name ?? '',
    },
    { icon: 'pound', label: 'Reference', value: dto.ref ?? '' },
  ].filter(f => !!f.value);

  const amount = dto.amount ?? 0;
  const paid = dto.amountPaid ?? 0;
  const advance = dto.advanceAmount ?? 0;
  const advancePaid =
    dto.paymentStatus !== 'unpaid' || (advance > 0 && paid >= advance);

  const tasks: WorkspaceTask[] = (dto.tasks ?? []).map(t => {
    const status = TASK_STATUSES.includes(t.status) ? t.status : 'pending';
    const due = dateLabel(t.dueDate);
    return {
      id: t.id,
      title: t.title,
      status,
      statusLabel: TASK_STATUS_LABEL[status],
      assigneeName: t.assigneeName ?? '',
      amountLabel: formatINR(t.amount),
      dueLabel: due ? `Due ${due}` : '',
    };
  });

  const timeline: WorkspaceTimelineEntry[] = (dto.timeline ?? [])
    .map((entry, i) => ({
      id: `${entry.at ?? ''}-${i}`,
      label: entry.label ?? '',
      note: entry.note ?? '',
      atLabel: dateTimeLabel(entry.at),
    }))
    .filter(entry => !!entry.label)
    // Newest first: the customer opens this to see what just happened.
    .reverse();

  return {
    id: dto.id,
    ref: dto.ref,
    photoUri: absoluteFileUrl(dto.occasionImageUrl),
    workspaceName: occasion
      ? `Your ${occasion.toLowerCase()} workspace`
      : WORKSPACE_COPY.fallbackName,
    // The occasion first: it is the name and nothing else. The stored title is
    // the fallback, with the date it carries taken off.
    title: occasion || nameOnly(dto.title) || WORKSPACE_COPY.fallbackName,
    status: dto.status,
    statusLabel: WORKSPACE_STATUS_LABEL[dto.status] ?? '',
    progress: Math.min(100, Math.max(0, Math.round(dto.progress ?? 0))),
    // 0 is a real answer ("today"); a booking with no date has none at all.
    daysToGo: dto.eventDate ? dto.daysToGo ?? 0 : null,
    steps: dto.steps ?? [],
    facts,
    payment: {
      totalLabel: formatINR(amount),
      paidLabel: formatINR(paid),
      /*
       * What is actually still owed: the total less what has been paid. The
       * server's `balanceAmount` is the total less the ADVANCE, paid or not —
       * with nothing paid yet it said ₹2,19,477 was due on a ₹3,13,538 booking.
       */
      dueLabel: formatINR(Math.max(0, amount - paid)),
      statusLabel: PAYMENT_STATUS_LABEL[dto.paymentStatus] ?? '',
      paidPercent:
        amount > 0 ? Math.min(100, Math.round((paid / amount) * 100)) : 0,
      paidHeadline: `₹${Math.round(Math.max(0, paid)).toLocaleString('en-IN')}`,
      advanceLabel: formatINR(advance),
      advanceState: advancePaid
        ? 'paid'
        : dto.advanceMethod === 'cash'
        ? 'cash_due'
        : 'due',
      balanceLabel: formatINR(
        dto.balanceAmount ?? Math.max(0, amount - advance),
      ),
    },
    tasksDone: tasks.filter(t => t.status === 'done').length,
    tasksTotal: tasks.length,
    tasks,
    timeline,
    organizerName: dto.organizer?.name ?? null,
    organizerId: dto.organizer?.id ?? '',
    organizerInitials: dto.organizer?.initials ?? '',
    organizerAvatarColor: dto.organizer?.avatarColor || '#1a2e5a',
    art: artFor(dto.occasion),
    dateLabel: eventDate,
    dateChip: chipFor(eventDate),
    dateDetail: dateDetailFor(dto.eventDate),
    venue: (dto.location ?? '').trim(),
    customerName: dto.customer?.name ?? null,
  };
}
