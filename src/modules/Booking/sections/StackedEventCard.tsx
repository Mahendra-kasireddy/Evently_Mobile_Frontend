import { DeckCard, type DeckCardModel } from '../../../Components';
import { BOOKING_COPY as COPY } from '../constants';
import type { BookingItem } from '../types';

/** One booking as a card in the shared deck (see Components/DeckCard). */
export function StackedEventCard({
  item,
  index,
  enterKey,
  onPress,
}: {
  item: BookingItem;
  index: number;
  enterKey: number;
  onPress: () => void;
}) {
  return (
    <DeckCard
      index={index}
      enterKey={enterKey}
      onPress={onPress}
      card={bookingDeckCard(item)}
    />
  );
}

/** "Today" / "3 days to go" — '' without a date. */
export function bookingCountdown(item: BookingItem): string {
  return item.daysToGo == null
    ? ''
    : item.daysToGo === 0
    ? COPY.today
    : COPY.daysToGo(item.daysToGo);
}

/** A booking as a deck card (the card and its sheet share it). */
export function bookingDeckCard(item: BookingItem): DeckCardModel {
  const countdown = bookingCountdown(item);
  return {
    id: item.id,
    title: cleanTitle(item.title),
    subline: [item.ref, item.organizerName ?? COPY.organizerTbd]
      .filter(Boolean)
      .join(' · '),
    corner: [item.statusPill, countdown].filter(Boolean).join(' · '),
    occasion: item.occasion,
    progress: item.progress,
    progressLabel: item.daysLabel,
    footLine: item.nextStep ? COPY.next + item.nextStep : '',
    accessibilityLabel: [item.title, item.statusLabel, countdown, COPY.open]
      .filter(Boolean)
      .join('. '),
  };
}

/** "Housewarming · 2026-11-30" → "Housewarming": the date is shown elsewhere. */
function cleanTitle(title: string): string {
  return (title ?? '')
    .replace(/\s*[·•|\-–—]\s*\d{4}-\d{2}-\d{2}\s*$/, '')
    .trim();
}

export default StackedEventCard;
