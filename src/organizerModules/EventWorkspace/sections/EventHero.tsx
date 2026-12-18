import { Image, Share, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, EventlyIcon, PressableScale } from '../../../Components';
import { OUI, TONE } from '../../Shared/ui';
import { EVENT_COPY } from '../constants';
import { EVENT_PHOTO } from '../design';
import { heroStyles as s } from '../styles';
import type { HeaderModel, TaskProgress } from '../types';

const COPY = EVENT_COPY.hero;

function Fact({
  icon,
  text,
  muted,
}: {
  icon: string;
  text: string;
  muted?: boolean;
}) {
  return (
    <View style={s.fact}>
      <EventlyIcon name={icon} size={20} color={OUI.ink} />
      <AppText
        variant="bodySmall"
        style={[s.factText, muted && s.factMuted]}
        numberOfLines={2}
      >
        {text}
      </AppText>
    </View>
  );
}

function Stat({
  icon,
  tint,
  value,
  label,
  first,
}: {
  icon: string;
  tint: string;
  value: string;
  label: string;
  first?: boolean;
}) {
  return (
    <View
      style={[s.stat, !first && s.statRule]}
      accessible
      accessibilityLabel={`${label} ${value}`}
    >
      <View style={[s.statMark, { backgroundColor: tint }]}>
        <EventlyIcon name={icon} size={18} color="#ffffff" />
      </View>
      <View style={s.statText}>
        <AppText
          variant="h3"
          style={[s.statValue, { color: tint }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {value}
        </AppText>
        <AppText variant="caption" style={s.statLabel} numberOfLines={1}>
          {label}
        </AppText>
      </View>
    </View>
  );
}

/**
 * The top of the event, drawn like the customer's workspace: the occasion's
 * photo with back and share over it, a card rising over its foot — status,
 * title, when, where, who — then the money, and three numbers under it.
 */
export function EventHero({
  header,
  progress,
  muted,
  onBack,
}: {
  header: HeaderModel;
  progress: TaskProgress;
  /** Closed events dim their photo. */
  muted: boolean;
  onBack: () => void;
}) {
  const insets = useSafeAreaInsets();
  const tone = TONE[toneKey(header.status.tone)];
  const when = [header.longDate, header.when].filter(Boolean).join(' · ');

  const share = () => {
    Share.share({
      message: [header.title, header.longDate, header.location]
        .filter(Boolean)
        .join(' · '),
    }).catch(() => undefined);
  };

  return (
    <View>
      <View style={s.hero}>
        <Image
          source={
            header.photoUri ? { uri: header.photoUri } : EVENT_PHOTO[header.art]
          }
          style={[s.photo, muted && s.photoMuted]}
          resizeMode="cover"
          accessible={false}
        />
        <Svg
          style={s.shade}
          width="100%"
          height="100%"
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient id="orgEvShade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#000000" stopOpacity={0.45} />
              <Stop offset="0.35" stopColor="#000000" stopOpacity={0} />
              <Stop offset="0.7" stopColor={OUI.page} stopOpacity={0} />
              <Stop offset="1" stopColor={OUI.page} stopOpacity={1} />
            </LinearGradient>
          </Defs>
          <Rect
            x={0}
            y={0}
            width="100%"
            height="100%"
            fill="url(#orgEvShade)"
          />
        </Svg>
        <View style={[s.topRow, { top: insets.top + 8 }]}>
          <PressableScale
            style={s.glass}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel={COPY.back}
            testID="event-back"
          >
            <EventlyIcon name="chevron-left" size={26} color="#ffffff" />
          </PressableScale>
          <PressableScale
            style={s.glass}
            onPress={share}
            accessibilityRole="button"
            accessibilityLabel={COPY.share}
          >
            <EventlyIcon name="share-variant" size={20} color="#ffffff" />
          </PressableScale>
        </View>
      </View>

      <View style={s.card}>
        <View style={s.status}>
          <View style={[s.statusDot, { backgroundColor: tone.ink }]} />
          <AppText variant="caption" style={s.statusText} numberOfLines={1}>
            {header.status.label}
          </AppText>
        </View>

        <AppText
          variant="h1"
          style={s.title}
          numberOfLines={2}
          accessibilityRole="header"
        >
          {header.title}
        </AppText>

        <Fact
          icon="calendar-clock"
          text={when || COPY.noDate}
          muted={!header.longDate}
        />
        <Fact
          icon="map-marker"
          text={header.location || `${COPY.venue}: ${COPY.notGiven}`}
          muted={!header.location}
        />
        {header.customerName ? (
          <Fact icon="account" text={COPY.forCustomer(header.customerName)} />
        ) : null}
        {header.occasion ? (
          <Fact icon="party-popper" text={header.occasion} />
        ) : null}

        {header.money.length > 0 ? (
          <>
            <View style={s.divider} />
            <View style={s.money}>
              {header.money.map((line, i) => (
                <View
                  key={line.key}
                  style={[s.moneyCell, i > 0 && s.statRule]}
                  accessible
                  accessibilityLabel={`${line.label} ${line.value}`}
                >
                  <AppText
                    variant="h3"
                    style={[s.moneyValue, line.settled && s.moneySettled]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                  >
                    {line.value}
                  </AppText>
                  <AppText
                    variant="caption"
                    style={s.moneyLabel}
                    numberOfLines={1}
                  >
                    {line.label}
                  </AppText>
                </View>
              ))}
            </View>
          </>
        ) : null}
      </View>

      <View style={s.stats}>
        <Stat
          first
          icon="cash-check"
          tint={OUI.red}
          value={`${header.paidPercent}%`}
          label={COPY.paidLabel}
        />
        <Stat
          icon="clipboard-check-outline"
          tint={OUI.amber}
          value={`${progress.done}/${progress.total}`}
          label={COPY.tasksLabel}
        />
        <Stat
          icon="calendar-clock"
          tint={OUI.blue}
          value={header.when || '—'}
          label={COPY.whenLabel}
        />
      </View>
    </View>
  );
}

/** The booking's status tones, in the organizer kit's names. */
function toneKey(tone: HeaderModel['status']['tone']): keyof typeof TONE {
  switch (tone) {
    case 'green':
      return 'green';
    case 'blue':
      return 'blue';
    case 'amber':
      return 'amber';
    case 'red':
      return 'red';
    default:
      return 'neutral';
  }
}

export default EventHero;
