import { Image, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppText,
  CornerBloom,
  EventlyIcon,
  GradientFill,
} from '../../../Components';
import { EVENT_COPY } from '../constants';
import {
  DETAIL_TINT,
  EVENT_PHOTO,
  HERO_SCRIM,
  ORG_ACCENT,
  STATUS_TONE,
  WHITE,
} from '../design';
import { heroStyles as s } from '../styles';
import type { HeaderModel } from '../types';

const COPY = EVENT_COPY.hero;

function DetailRow({
  icon,
  tint,
  label,
  value,
  faint,
}: {
  icon: string;
  tint: { ink: string; soft: string };
  label: string;
  value: string;
  faint?: boolean;
}) {
  return (
    <View style={s.row} accessible accessibilityLabel={`${label}: ${value}`}>
      <View style={[s.rowIcon, { backgroundColor: tint.soft }]}>
        <EventlyIcon name={icon} size={19} color={tint.ink} />
      </View>
      <View style={s.rowText}>
        <AppText variant="label" style={s.rowLabel}>
          {label}
        </AppText>
        <AppText
          variant="body"
          style={[s.rowValue, faint && s.rowValueFaint]}
          numberOfLines={1}
        >
          {value}
        </AppText>
      </View>
    </View>
  );
}

/**
 * The top of the event: its photo edge to edge with the back button, status,
 * "In 14 days" and the title over it; then a details card lapping over the
 * photo's foot — date, customer, venue — and the money, with a bar for how
 * much of it is paid.
 */
export function EventHero({
  header,
  muted,
  onBack,
}: {
  header: HeaderModel;
  /** Closed events dim their photo. */
  muted: boolean;
  onBack: () => void;
}) {
  const insets = useSafeAreaInsets();
  const tone = STATUS_TONE[header.status.tone];
  const subline = [header.occasion, header.customerName]
    .filter(Boolean)
    .join('  •  ');

  return (
    <View>
      <View style={[s.hero, { paddingTop: insets.top }]}>
        <Image
          source={
            header.photoUri ? { uri: header.photoUri } : EVENT_PHOTO[header.art]
          }
          style={[s.photo, muted && s.photoMuted]}
          resizeMode="cover"
        />
        <View style={s.topScrim} pointerEvents="none">
          <GradientFill
            colors={HERO_SCRIM}
            opacities={[0.55, 0]}
            direction="down"
          />
        </View>
        <View style={s.bottomScrim} pointerEvents="none">
          <GradientFill
            colors={HERO_SCRIM}
            opacities={[0, 0.85]}
            direction="down"
          />
        </View>

        <View style={s.topBar}>
          <Pressable
            onPress={onBack}
            style={({ pressed }) => [s.back, pressed && s.pressed]}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={COPY.back}
            testID="event-back"
          >
            <EventlyIcon name="chevron-left" size={26} color={WHITE} />
          </Pressable>
          <View style={[s.status, { backgroundColor: tone.soft }]}>
            <View style={[s.statusDot, { backgroundColor: tone.ink }]} />
            <AppText
              variant="label"
              style={[s.statusText, { color: tone.ink }]}
            >
              {header.status.label}
            </AppText>
          </View>
        </View>

        <View style={s.heroText}>
          <View style={s.when}>
            <EventlyIcon name="calendar-clock" size={13} color={WHITE} />
            <AppText variant="label" style={s.whenText}>
              {header.when}
            </AppText>
          </View>
          <AppText variant="h1" style={s.title} numberOfLines={2}>
            {header.title}
          </AppText>
          {subline ? (
            <AppText variant="bodySmall" style={s.subline} numberOfLines={1}>
              {subline}
            </AppText>
          ) : null}
        </View>
      </View>

      <View style={s.card}>
        <View style={s.bloom} pointerEvents="none">
          <CornerBloom
            size={92}
            petal={ORG_ACCENT.marigold}
            stem={ORG_ACCENT.jade}
          />
        </View>

        <DetailRow
          icon="calendar-blank-outline"
          tint={DETAIL_TINT.date}
          label={COPY.date}
          value={header.longDate || COPY.noDate}
          faint={!header.longDate}
        />
        <DetailRow
          icon="account-outline"
          tint={DETAIL_TINT.customer}
          label={COPY.customer}
          value={header.customerName || COPY.notGiven}
          faint={!header.customerName}
        />
        <DetailRow
          icon="map-marker-outline"
          tint={DETAIL_TINT.venue}
          label={COPY.venue}
          value={header.location || COPY.notGiven}
          faint={!header.location}
        />

        <View style={s.divider} />

        <View style={s.payHead}>
          <AppText variant="bodySmall" style={s.payTitle}>
            {COPY.payment}
          </AppText>
          <AppText variant="caption" style={s.payPercent}>
            {COPY.paid(header.paidPercent)}
          </AppText>
        </View>
        <View
          style={s.track}
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: 100, now: header.paidPercent }}
        >
          <View style={[s.fill, { width: `${header.paidPercent}%` }]} />
        </View>

        <View style={s.money}>
          {header.money.map((line, i) => (
            <View
              key={line.key}
              style={[s.moneyCell, i > 0 && s.moneyCellSplit]}
              accessible
              accessibilityLabel={`${line.label} ${line.value}`}
            >
              <AppText variant="label" style={s.moneyLabel} numberOfLines={1}>
                {line.label}
              </AppText>
              <AppText
                variant="h3"
                style={[s.moneyValue, line.settled && s.moneySettled]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {line.value}
              </AppText>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

export default EventHero;
