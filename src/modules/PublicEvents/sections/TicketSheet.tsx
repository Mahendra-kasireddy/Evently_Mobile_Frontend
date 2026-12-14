import { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, EventlyIcon } from '../../../Components';
import { formatPrice, ticketAvailability } from '../constants';
import { sheetStyles as s } from '../detail.styles';
import { PE_ACCENT, PE_NAVY } from '../styles';
import type { TicketOption } from '../types';

interface TicketSheetProps {
  visible: boolean;
  ticketTypes: TicketOption[];
  timezone: string;
  /** False when the event is not selling at all — every card is then off. */
  canBook: boolean;
  onClose: () => void;
  /** One type and how many seats: on to checkout. */
  onContinue: (ticketTypeId: string, quantity: number) => void;
}

/** The dearest type wears the crown; the rest are tickets. */
function iconFor(option: TicketOption, top: number): string {
  return option.price > 0 && option.price === top
    ? 'crown-outline'
    : 'ticket-outline';
}

/**
 * "Select Ticket Type" — a bottom sheet over the event.
 *
 * One type per booking, because that is what the server books, then the
 * number of seats. Every limit is the server's: what is left, and the most
 * this customer may take (`maxForYou`).
 */
export function TicketSheet({
  visible,
  ticketTypes,
  timezone,
  canBook,
  onClose,
  onContinue,
}: TicketSheetProps) {
  const insets = useSafeAreaInsets();
  const buyable = (t: TicketOption) => canBook && t.onSale && t.maxForYou > 0;
  const firstBuyable = ticketTypes.find(buyable)?.id ?? null;
  const [typeId, setTypeId] = useState<string | null>(firstBuyable);
  const [seats, setSeats] = useState(1);

  /* Each opening starts on the first type that can be bought, one seat. */
  useEffect(() => {
    if (visible) {
      setTypeId(firstBuyable);
      setSeats(1);
    }
  }, [visible, firstBuyable]);

  const chosen = ticketTypes.find(t => t.id === typeId) ?? null;
  const max = chosen ? chosen.maxForYou : 0;
  const top = Math.max(0, ...ticketTypes.map(t => t.price));

  const pick = (option: TicketOption) => {
    if (!buyable(option)) return;
    setTypeId(option.id);
    setSeats(n => Math.max(1, Math.min(n, option.maxForYou)));
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={s.overlay} onPress={onClose}>
        <Pressable
          style={[s.sheet, { paddingBottom: Math.max(insets.bottom, 16) }]}
          onPress={() => undefined}
          testID="ticket-sheet"
        >
          <View style={s.handle} />
          <AppText variant="h3" style={s.title}>
            Select Ticket Type
          </AppText>

          <ScrollView
            contentContainerStyle={s.list}
            showsVerticalScrollIndicator={false}
          >
            {ticketTypes.map(option => {
              const on = option.id === typeId;
              const ok = buyable(option);
              return (
                <TouchableOpacity
                  key={option.id}
                  style={[s.card, on && s.cardOn, !ok && s.cardOff]}
                  activeOpacity={0.85}
                  disabled={!ok}
                  onPress={() => pick(option)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on, disabled: !ok }}
                  accessibilityLabel={`${option.name}, ${formatPrice(
                    option.price,
                  )} per person`}
                  testID={`ticket-type-${option.id}`}
                >
                  <View style={s.cardBody}>
                    <View style={s.icon}>
                      <EventlyIcon
                        name={iconFor(option, top)}
                        size={22}
                        color={PE_ACCENT}
                      />
                    </View>
                    <AppText variant="h3" style={s.name} numberOfLines={1}>
                      {option.name}
                    </AppText>
                    {option.description ? (
                      <AppText variant="caption" style={s.note}>
                        {option.description}
                      </AppText>
                    ) : null}
                  </View>
                  <View style={s.tear}>
                    <View style={s.dash} />
                    <View style={[s.notch, s.notchLeft, on && s.notchOn]} />
                    <View style={[s.notch, s.notchRight, on && s.notchOn]} />
                  </View>
                  <View style={s.cardFoot}>
                    <AppText variant="h3" style={s.price}>
                      {option.price > 0 ? formatPrice(option.price) : 'Free'}
                      <AppText variant="caption" style={s.per}>
                        {' /Person'}
                      </AppText>
                    </AppText>
                    {!ok ? (
                      <AppText variant="caption" style={s.state}>
                        {option.available <= 0
                          ? 'Sold out'
                          : option.onSale && option.maxForYou <= 0
                          ? 'Limit reached'
                          : ticketAvailability(option, timezone)}
                      </AppText>
                    ) : null}
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={s.seats}>
            <View>
              <AppText variant="body" style={s.seatsLabel}>
                Number of Seats
              </AppText>
              {chosen ? (
                <AppText variant="caption" style={s.seatsHint}>
                  {`Up to ${max} for you`}
                </AppText>
              ) : null}
            </View>
            <View style={s.stepper}>
              <TouchableOpacity
                style={[s.step, seats <= 1 && s.stepOff]}
                disabled={!chosen || seats <= 1}
                onPress={() => setSeats(n => Math.max(1, n - 1))}
                accessibilityRole="button"
                accessibilityLabel="One fewer seat"
                testID="seats-minus"
              >
                <EventlyIcon name="minus" size={16} color={PE_NAVY} />
              </TouchableOpacity>
              <AppText variant="h3" style={s.count}>
                {chosen ? seats : 0}
              </AppText>
              <TouchableOpacity
                style={[
                  s.step,
                  s.stepOn,
                  (!chosen || seats >= max) && s.stepOff,
                ]}
                disabled={!chosen || seats >= max}
                onPress={() => setSeats(n => Math.min(max, n + 1))}
                accessibilityRole="button"
                accessibilityLabel="One more seat"
                testID="seats-plus"
              >
                <EventlyIcon name="plus" size={16} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </View>

          {chosen ? (
            <View style={s.total}>
              <AppText variant="bodySmall" style={s.totalLabel}>
                {`${seats} × ${chosen.name}`}
              </AppText>
              <AppText variant="bodySmall" style={s.totalValue}>
                {formatPrice(chosen.price * seats)}
              </AppText>
            </View>
          ) : null}

          <TouchableOpacity
            style={[s.continue, !chosen && s.continueOff]}
            disabled={!chosen}
            onPress={() => chosen && onContinue(chosen.id, seats)}
            accessibilityRole="button"
            testID="continue-to-payment"
          >
            <AppText variant="button" style={s.continueText}>
              Continue
            </AppText>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export default TicketSheet;
