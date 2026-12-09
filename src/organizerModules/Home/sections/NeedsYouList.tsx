import { View } from 'react-native';
import { AppText, EventlyIcon, PressableScale } from '../../../Components';
import { HOME_COPY as COPY } from '../constants';
import { NEEDS_LOOK } from '../design';
import { needsStyles as s } from '../styles';

function NeedPill({
  kind,
  count,
  label,
  onPress,
}: {
  kind: keyof typeof NEEDS_LOOK;
  count: number;
  label: string;
  onPress: () => void;
}) {
  const look = NEEDS_LOOK[kind];
  return (
    <PressableScale
      style={[s.pill, { backgroundColor: look.soft }]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${count} ${label}`}
    >
      <View style={s.pillIcon}>
        <EventlyIcon name={look.icon} size={19} color={look.ink} />
      </View>
      <AppText variant="bodySmall" style={[s.pillText, { color: look.ink }]}>
        <AppText variant="bodySmall" style={[s.pillCount, { color: look.ink }]}>
          {`${count} `}
        </AppText>
        {label}
      </AppText>
      <EventlyIcon name="arrow-right" size={16} color={look.ink} />
    </PressableScale>
  );
}

/**
 * What customers are waiting on — not a card, but tinted pills under a
 * heading with a red dot: "1 enquiry to quote →", "2 bookings to confirm →".
 */
export function NeedsYouList({
  toQuote,
  toConfirm,
  onQuote,
  onConfirm,
}: {
  toQuote: number;
  toConfirm: number;
  onQuote: () => void;
  onConfirm: () => void;
}) {
  return (
    <View>
      <View style={s.head}>
        <AppText variant="h3" style={s.title} accessibilityRole="header">
          {COPY.needsTitle}
        </AppText>
        <View style={s.pulse} />
      </View>
      <View style={s.pills}>
        {toQuote > 0 ? (
          <NeedPill
            kind="quote"
            count={toQuote}
            label={COPY.toQuote(toQuote)}
            onPress={onQuote}
          />
        ) : null}
        {toConfirm > 0 ? (
          <NeedPill
            kind="confirm"
            count={toConfirm}
            label={COPY.toConfirm(toConfirm)}
            onPress={onConfirm}
          />
        ) : null}
      </View>
    </View>
  );
}

export default NeedsYouList;
