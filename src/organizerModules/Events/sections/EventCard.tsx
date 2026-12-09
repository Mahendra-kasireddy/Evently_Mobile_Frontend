import { Image, View } from 'react-native';
import {
  AppText,
  EventlyIcon,
  GradientFill,
  PressableScale,
} from '../../../Components';
import { EVENTS_COPY as COPY } from '../constants';
import {
  EVENT_PHOTO,
  ORG_ACTION_GRADIENT,
  ORG_INK,
  PHOTO_SCRIM,
} from '../design';
import { cardStyles as s, statusToneStyles } from '../styles';
import type { EventItem } from '../types';

/**
 * One booking as a photo card: the occasion's picture with the status on top
 * and "In 14 days" in the corner, a thin task-progress line along its foot,
 * then the title, who and where, and the money.
 *
 * Waiting on the organizer, the card adds the deadline and "Review & respond"
 * in the action colour. The whole card opens the event.
 */
export function EventCard({
  item,
  onOpen,
}: {
  item: EventItem;
  onOpen: () => void;
}) {
  const tone = statusToneStyles[item.status.tone];
  const meta = [item.occasion, item.customerName, item.location].filter(
    Boolean,
  );
  const percent = item.tasksTotal
    ? Math.round((item.tasksDone / item.tasksTotal) * 100)
    : 0;
  const showProgress = !item.awaiting && !item.past;
  const date = item.day ? `${item.day} ${item.month}` : COPY.noDate;

  return (
    <PressableScale
      style={[s.card, item.awaiting && s.cardUrgent]}
      onPress={onOpen}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}, ${item.when}. ${item.status.label}`}
      testID={`event-card-${item.id}`}
    >
      <View style={s.media}>
        <Image
          source={EVENT_PHOTO[item.art]}
          style={[s.photo, item.past && s.photoPast]}
          resizeMode="cover"
        />
        <GradientFill
          colors={PHOTO_SCRIM}
          opacities={[0, 0.55]}
          direction="down"
        />

        <View style={[s.status, tone.box]}>
          <AppText variant="label" style={[s.statusText, tone.text]}>
            {item.status.label}
          </AppText>
        </View>

        <View style={s.dateBadge}>
          <EventlyIcon name="calendar-blank" size={13} color={ORG_INK.ink} />
          <AppText variant="label" style={s.dateBadgeText}>
            {date}
          </AppText>
        </View>

        <View style={s.whenBadge}>
          <AppText variant="label" style={s.whenBadgeText}>
            {item.when}
          </AppText>
        </View>

        {showProgress ? (
          <View style={s.progressTrack}>
            <View style={[s.progressFill, { width: `${percent}%` }]} />
          </View>
        ) : null}
      </View>

      <View style={s.body}>
        <AppText variant="h3" style={s.title} numberOfLines={1}>
          {item.title}
        </AppText>

        {meta.length ? (
          <View style={s.metaRow}>
            {meta.map((part, i) => (
              <View key={`${part}-${i}`} style={s.metaPart}>
                {i > 0 ? <View style={s.dot} /> : null}
                <AppText
                  variant="bodySmall"
                  style={s.meta}
                  numberOfLines={1}
                >
                  {part}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}

        <View style={s.statsRow}>
          <AppText variant="bodySmall" style={s.amount}>
            {item.amount}
          </AppText>
          {item.paid ? (
            <AppText variant="caption" style={s.paid}>
              {item.paid}
            </AppText>
          ) : null}
          {showProgress ? (
            <AppText variant="caption" style={s.tasks}>
              {item.tasksTotal
                ? COPY.tasks(item.tasksDone, item.tasksTotal)
                : COPY.noTasks}
            </AppText>
          ) : null}
        </View>

        {item.awaiting ? (
          <View style={s.actionRow}>
            {item.respondBy ? (
              <View style={[s.respond, item.respondUrgent && s.respondUrgent]}>
                <EventlyIcon
                  name="timer-sand"
                  size={15}
                  color={item.respondUrgent ? '#c2361f' : '#8a5410'}
                />
                <AppText
                  variant="caption"
                  style={[
                    s.respondText,
                    item.respondUrgent && s.respondTextUrgent,
                  ]}
                  numberOfLines={1}
                >
                  {item.respondBy}
                </AppText>
              </View>
            ) : (
              <View style={s.flex} />
            )}
            <View style={s.button}>
              <GradientFill colors={ORG_ACTION_GRADIENT} direction="across" />
              <AppText variant="bodySmall" style={s.buttonText}>
                {COPY.review}
              </AppText>
              <EventlyIcon name="arrow-right" size={16} color="#ffffff" />
            </View>
          </View>
        ) : null}
      </View>
    </PressableScale>
  );
}

export default EventCard;
