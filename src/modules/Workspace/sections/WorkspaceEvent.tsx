import { useEffect, useRef } from 'react';
import { Animated, Image, Pressable, Share, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppText,
  EventlyIcon,
  PressableScale,
  useReducedMotion,
} from '../../../Components';
import type { GuestDTO } from '../../GuestList/types';
import {
  OCCASION_PHOTO,
  OCCASION_TAGLINE,
  WORKSPACE_STATUS_COLOR,
} from '../constants';
import { INK, MUTED, ev as s } from '../event.styles';
import { WS_PAGE } from '../premium.styles';
import type { GuestSummary, WorkspaceViewModel } from '../types';

const FACE_COLORS = ['#e8633a', '#7c4ddb', '#1f9d6b', '#2b6fd6', '#d6457a'];
const MAX_FACES = 4;

/** A slow breath for the status dot while something is still pending. */
function LiveDot({ color, active }: { color: string; active: boolean }) {
  const reduceMotion = useReducedMotion();
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!active || reduceMotion) return undefined;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 0.25,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [active, reduceMotion, pulse]);
  return (
    <Animated.View
      style={[s.statusDot, { backgroundColor: color, opacity: pulse }]}
    />
  );
}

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
      <EventlyIcon name={icon} size={20} color={INK} />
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

function initialOf(name: string): string {
  return (name.trim()[0] ?? '?').toUpperCase();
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
    <View style={[s.stat, !first && s.statRule]}>
      <View style={[s.statMark, { backgroundColor: tint }]}>
        <EventlyIcon name={icon} size={18} color="#ffffff" />
      </View>
      <View style={s.statText}>
        <AppText
          variant="h3"
          style={[s.statValue, { color: tint }]}
          numberOfLines={1}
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
 * The top of the workspace, drawn like an event page: the occasion's photo
 * with back and share over it, then a card — status, title, when, where,
 * who is organizing, the guests' faces (tap for the guest list) and a line
 * about the occasion — and three numbers under it.
 */
export function WorkspaceEvent({
  data,
  guests,
  guestSummary,
  onBack,
  onOpenGuests,
}: {
  data: WorkspaceViewModel;
  guests: GuestDTO[];
  guestSummary: GuestSummary | null;
  onBack: () => void;
  onOpenGuests: () => void;
}) {
  const insets = useSafeAreaInsets();
  /* The admin's category photo for the occasion; the bundled one without. */
  const photo = data.photoUri
    ? { uri: data.photoUri }
    : OCCASION_PHOTO[data.art] ?? OCCASION_PHOTO.birthday;
  const tagline = OCCASION_TAGLINE[data.art] ?? '';
  const statusColor = WORKSPACE_STATUS_COLOR[data.status] ?? '#22a06b';
  const pending =
    data.status === 'pending' || data.status === 'awaiting_organizer';
  const when = [data.dateLabel, data.dateDetail].filter(Boolean).join(', ');
  const total = guestSummary?.total ?? guests.length;
  const faces = guests.slice(0, MAX_FACES);
  const more = Math.max(0, total - faces.length);

  const share = () => {
    Share.share({
      message: [data.title, when, data.venue].filter(Boolean).join(' · '),
    }).catch(() => undefined);
  };

  return (
    <View>
      <View style={s.hero}>
        <Image
          source={photo}
          style={s.heroImage}
          resizeMode="cover"
          accessible={false}
        />
        {/* Dark at the top for the buttons, fading to the page at the foot. */}
        <Svg
          style={s.fill}
          width="100%"
          height="100%"
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient id="wsEvShade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#000000" stopOpacity={0.45} />
              <Stop offset="0.35" stopColor="#000000" stopOpacity={0} />
              <Stop offset="0.7" stopColor={WS_PAGE} stopOpacity={0} />
              <Stop offset="1" stopColor={WS_PAGE} stopOpacity={1} />
            </LinearGradient>
          </Defs>
          <Rect x={0} y={0} width="100%" height="100%" fill="url(#wsEvShade)" />
        </Svg>
        <View style={[s.topRow, { top: insets.top + 8 }]}>
          <PressableScale
            style={s.glass}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <EventlyIcon name="chevron-left" size={26} color="#ffffff" />
          </PressableScale>
          <View style={s.glassCol}>
            <PressableScale
              style={s.glass}
              onPress={share}
              accessibilityRole="button"
              accessibilityLabel="Share event details"
            >
              <EventlyIcon name="share-variant" size={20} color="#ffffff" />
            </PressableScale>
          </View>
        </View>
      </View>

      <View style={s.card}>
        {data.statusLabel ? (
          <View style={s.status}>
            <LiveDot color={statusColor} active={pending} />
            <AppText variant="caption" style={s.statusText} numberOfLines={1}>
              {data.statusLabel}
            </AppText>
          </View>
        ) : null}

        <AppText
          variant="h1"
          style={s.title}
          numberOfLines={2}
          accessibilityRole="header"
        >
          {data.title}
        </AppText>

        {when ? <Fact icon="calendar-clock" text={when} /> : null}
        {data.venue ? <Fact icon="map-marker" text={data.venue} /> : null}
        {total > 0 ? (
          <Fact
            icon="account-group"
            text={`${total} ${total === 1 ? 'Guest' : 'Guests'} Invited`}
          />
        ) : null}
        {data.organizerName ? (
          <Fact
            icon="account-tie"
            text={`Organized by ${data.organizerName}`}
          />
        ) : null}
        {data.ref ? (
          <Fact icon="pound" text={`Booking ${data.ref}`} muted />
        ) : null}

        {/* In place of "friends attending": your guests, tap for the list. */}
        <AppText variant="body" style={s.guestsLabel}>
          Your Guests
        </AppText>
        <Pressable
          style={s.guestsRow}
          onPress={onOpenGuests}
          accessibilityRole="button"
          accessibilityLabel={
            total > 0
              ? `Your guests, ${total}. Open the guest list`
              : 'Add your guests'
          }
          testID="workspace-guests"
        >
          {faces.map((g, i) => (
            <View
              key={g.id}
              style={[
                s.face,
                i > 0 && s.faceShift,
                { backgroundColor: FACE_COLORS[i % FACE_COLORS.length] },
              ]}
            >
              <AppText variant="bodySmall" style={s.faceText}>
                {initialOf(g.name)}
              </AppText>
              {/* Green once they have opened the invitation. */}
              <View
                style={[s.faceDot, g.viewed ? s.dotOpened : s.dotWaiting]}
              />
            </View>
          ))}
          {more > 0 ? (
            <View style={[s.face, s.faceShift, s.faceMore]}>
              <AppText variant="caption" style={s.faceMoreText}>
                {`+${more}`}
              </AppText>
            </View>
          ) : null}
          {total === 0 ? (
            <View style={s.faceAdd}>
              <EventlyIcon name="plus" size={20} color={MUTED} />
            </View>
          ) : null}
          <AppText variant="caption" style={s.guestsNote} numberOfLines={2}>
            {total === 0
              ? 'Add the people you’re inviting'
              : guestSummary
              ? `${guestSummary.viewed} opened · ${guestSummary.sent} sent`
              : ''}
          </AppText>
        </Pressable>

        {tagline ? (
          <>
            <View style={s.divider} />
            <AppText variant="bodySmall" style={s.about}>
              {tagline}
            </AppText>
          </>
        ) : null}
      </View>

      <View style={s.stats}>
        <Stat
          first
          icon="chart-donut"
          tint="#e8a317"
          value={`${data.progress}%`}
          label="Planning"
        />
        <Stat
          icon="cash-check"
          tint="#e0533d"
          value={`${data.payment.paidPercent}%`}
          label="Paid"
        />
        {data.daysToGo !== null && data.daysToGo >= 0 ? (
          <Stat
            icon="calendar-clock"
            tint="#2b6fd6"
            value={
              data.daysToGo === 0
                ? 'Today'
                : `${data.daysToGo} ${data.daysToGo === 1 ? 'day' : 'days'}`
            }
            label={data.daysToGo === 0 ? 'Event day' : 'To go'}
          />
        ) : (
          <Stat
            icon="clipboard-check-outline"
            tint="#2b6fd6"
            value={`${data.tasksDone}/${data.tasksTotal}`}
            label="Tasks done"
          />
        )}
      </View>
    </View>
  );
}

export default WorkspaceEvent;
