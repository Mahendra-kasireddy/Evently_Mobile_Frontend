import type { DeckCardModel } from '../../Components';
import type { BookedEventViewModel, CurrentEventViewModel } from './types';

/*
 * "Your events" as the stacked deck: shared by the See-all screen and the
 * List screen, so both draw the same cards and sheet.
 */

export function countdownFor(e: CurrentEventViewModel): string {
  return e.daysToGo == null || e.daysToGo < 0
    ? ''
    : e.daysToGo === 0
    ? 'Today'
    : e.daysToGo === 1
    ? 'Tomorrow'
    : `In ${e.daysToGo} days`;
}

export function stageFor(e: CurrentEventViewModel): string {
  return e.stageLabel
    ? e.stageLabel.charAt(0) + e.stageLabel.slice(1).toLowerCase()
    : '';
}

/** One Home event as a deck card. */
export function deckCardFor(e: CurrentEventViewModel): DeckCardModel {
  const countdown = countdownFor(e);
  const stage = stageFor(e);
  return {
    id: `${e.source}-${e.refId}`,
    title: e.title.replace(/\s*[·•|\-–—]\s*\d{4}-\d{2}-\d{2}\s*$/, '').trim(),
    subline: e.factsLine,
    corner: [stage, countdown].filter(Boolean).join(' · '),
    occasion: e.occasion,
    progress: e.progress,
    progressLabel: e.closesLabel || countdown,
    footLine: e.ctaLabel,
    accessibilityLabel: [e.title, e.stageLabel, e.factsLine, e.ctaLabel]
      .filter(Boolean)
      .join('. '),
  };
}

/** The deck sheet's chips and details for one event. */
export function deckSheetFor(e: CurrentEventViewModel) {
  return {
    chips: [e.closesLabel || countdownFor(e), stageFor(e)],
    details: [
      { label: 'Date', value: e.when },
      { label: 'Place', value: e.where },
      { label: 'Guests', value: e.guests },
      { label: 'Quotes', value: e.quotedLabel },
      { label: 'Price range', value: e.spreadLabel },
      { label: 'Waiting on', value: e.awaitingLabel },
    ],
  };
}

const BOOKED_STATUS: Record<BookedEventViewModel['status'], string> = {
  pending: 'Booking placed',
  awaiting_organizer: 'Awaiting organizer',
  confirmed: 'Booked',
  in_progress: 'In progress',
};

/** A booked event (Home's "Your bookings") as a deck card. */
export function bookedDeckCard(b: BookedEventViewModel): DeckCardModel {
  const status = BOOKED_STATUS[b.status] ?? 'Booked';
  const countdown = [b.daysToGoValue, b.daysToGoLabel]
    .filter(Boolean)
    .join(' ');
  return {
    id: b.id,
    title: b.title.replace(/\s*[·•|\-–—]\s*\d{4}-\d{2}-\d{2}\s*$/, '').trim(),
    subline: [b.ref, b.organizerName].filter(Boolean).join(' · '),
    corner: [status, countdown].filter(Boolean).join(' · '),
    occasion: b.title,
    progress: b.progress,
    progressLabel: b.stepsDoneLabel,
    footLine: b.organizerNote,
    accessibilityLabel: [b.title, status, countdown, 'Open workspace']
      .filter(Boolean)
      .join('. '),
  };
}

/** The deck sheet's chips and details for a booked event. */
export function bookedSheetFor(b: BookedEventViewModel) {
  return {
    chips: [
      [b.daysToGoValue, b.daysToGoLabel].filter(Boolean).join(' '),
      BOOKED_STATUS[b.status] ?? 'Booked',
    ],
    details: [
      { label: 'Booking', value: b.ref },
      { label: 'Date', value: b.dateLabel },
      { label: 'Place', value: b.location },
      { label: 'Guests', value: b.guestsLabel },
      { label: 'Organizer', value: b.organizerName },
      { label: 'Progress', value: b.stepsDoneLabel },
    ],
  };
}
