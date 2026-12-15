import { useState } from 'react';
import { Image, Modal, Pressable, TouchableOpacity, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { EventlyIcon, AppText } from '../../../Components';
import {
  BOOKED_CARD_PHOTO_BG,
  BOOKED_CTA,
  BOOKED_STATUS_LABEL,
  BOOKED_STEP_DONE_COLOR,
  HERO_ACCENT_COLOR,
  HOME_NAVY,
} from '../constants';
import { bookedEventStyles as s } from '../styles';
import type { BookedEventViewModel } from '../types';

const CORPORATE_PHOTO = require('../../../assets/images/Corporate.jpeg');
const FLORAL_PHOTO = require('../../../assets/images/flowers_workspace.webp');

interface BookedEventCardProps {
  data: BookedEventViewModel;
  /** Opens this booking's workspace. */
  onPress: () => void;
  /** Opens the thread with the organizer. Dropped when there is none to open. */
  onMessageOrganizer?: () => void;
  /**
   * True when this card is one of several in the horizontal row, which fixes
   * its width and leaves the row's own padding to the list.
   */
  inRow?: boolean;
  /** An admin-uploaded photo for this occasion, or '' for the bundled one. */
  photoUrl?: string;
}

/** The bundled picture for an occasion without an uploaded one. */
function bundledPhotoFor(title: string): ImageSourcePropType {
  return /corporate|office|conference/i.test(title)
    ? CORPORATE_PHOTO
    : FLORAL_PHOTO;
}

/** "4 days to go" / "Tomorrow" / "Today" — '' once it has passed. */
function countdown(daysToGo: number): string {
  if (daysToGo > 1) return `${daysToGo} days to go`;
  if (daysToGo === 1) return 'Tomorrow';
  if (daysToGo === 0) return 'Today';
  return '';
}

/**
 * The one line the customer needs about where things stand: who they are
 * waiting on, the step in progress, or that it is all done.
 */
function nextFor(data: BookedEventViewModel) {
  if (!data.organizerConfirmed) {
    return {
      label: 'Waiting for',
      text: `${data.organizerName} to confirm`,
      icon: 'timer-sand',
    };
  }
  const next = data.steps.find(step => !step.done);
  if (!next) {
    return {
      label: 'All set',
      text: 'Enjoy your event!',
      icon: 'party-popper',
    };
  }
  return { label: 'Next', text: next.label, icon: 'progress-clock' };
}

/**
 * Home's ongoing-booking card, from the customer's side: what it is, when,
 * who is handling it, and what happens next. Venue, guests, the booking
 * reference and the step-by-step tracker live in the workspace the card opens.
 *
 * Every value is composed by the backend (BookingService.getActiveForUser) and
 * rendered as given. The four milestones are each resolved from real state —
 * the organizer accepting, every assigned sub-vendor accepting, the invitation
 * being approved, delivery starting.
 *
 * The card opens the workspace. Messaging the organizer moved into the "⋯"
 * menu, so the card keeps one obvious action while the second stays reachable.
 */
export function BookedEventCard({
  data,
  onPress,
  onMessageOrganizer,
  inRow = false,
  photoUrl = '',
}: BookedEventCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const next = nextFor(data);
  const doneCount = data.steps.filter(step => step.done).length;
  /* Per card: two on screen would otherwise share one gradient id. */
  const fadeId = `booked-fade-${data.id}`;

  const card = (
    <TouchableOpacity
      style={[s.card, inRow && s.cardInRow]}
      activeOpacity={0.95}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${BOOKED_CTA} for ${data.title}`}
      testID={`booked-card-${data.id}`}
    >
      <View style={s.head}>
        <View style={s.photo} pointerEvents="none">
          <Image
            source={photoUrl ? { uri: photoUrl } : bundledPhotoFor(data.title)}
            style={s.photoImage}
            resizeMode="cover"
          />
          <Svg style={s.photoFade} width="100%" height="100%">
            <Defs>
              <LinearGradient id={fadeId} x1="0" y1="0" x2="1" y2="0">
                <Stop
                  offset="0"
                  stopColor={BOOKED_CARD_PHOTO_BG}
                  stopOpacity={1}
                />
                <Stop
                  offset="0.3"
                  stopColor={BOOKED_CARD_PHOTO_BG}
                  stopOpacity={0.85}
                />
                <Stop
                  offset="0.65"
                  stopColor={BOOKED_CARD_PHOTO_BG}
                  stopOpacity={0}
                />
              </LinearGradient>
            </Defs>
            <Rect
              x={0}
              y={0}
              width="100%"
              height="100%"
              fill={`url(#${fadeId})`}
            />
          </Svg>
        </View>

        <View style={s.topRow}>
          <View style={s.statusPill}>
            <EventlyIcon name="check" size={13} color={HERO_ACCENT_COLOR} />
            <AppText variant="label" style={s.statusText}>
              {BOOKED_STATUS_LABEL[data.status]}
            </AppText>
          </View>
          <View style={s.topSpacer} />
          <TouchableOpacity
            style={s.more}
            onPress={() => setMenuOpen(true)}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={`More for ${data.title}`}
          >
            <EventlyIcon name="dots-horizontal" size={20} color={HOME_NAVY} />
          </TouchableOpacity>
        </View>

        <AppText variant="h1" style={s.title} numberOfLines={1}>
          {data.title}
        </AppText>

        {/* Only what the customer checks at a glance: when, and who is
            handling it. Venue and guest count are their own details — they
            live in the workspace one tap away. */}
        <View style={s.facts}>
          {data.dateLabel ? (
            <View style={s.fact}>
              <EventlyIcon
                name="calendar-month-outline"
                size={16}
                color={HOME_NAVY}
              />
              <AppText variant="caption" style={s.factText} numberOfLines={1}>
                {data.dateLabel}
                {countdown(data.daysToGo) ? (
                  <AppText variant="caption" style={s.countdown}>
                    {`  ·  ${countdown(data.daysToGo)}`}
                  </AppText>
                ) : null}
              </AppText>
            </View>
          ) : null}
          {data.organizerName ? (
            <View style={s.fact}>
              <EventlyIcon
                name="account-tie-outline"
                size={16}
                color={HOME_NAVY}
              />
              <AppText variant="caption" style={s.factText} numberOfLines={1}>
                {data.organizerName}
              </AppText>
            </View>
          ) : null}
        </View>
      </View>

      <View style={s.body}>
        <View style={s.nextRow}>
          <View style={s.statusIcon}>
            <EventlyIcon name={next.icon} size={18} color={HERO_ACCENT_COLOR} />
          </View>
          <View style={s.statusTextCol}>
            <AppText variant="caption" style={s.nextLabel}>
              {next.label}
            </AppText>
            <AppText
              variant="body"
              weight="medium"
              style={s.statusTitle}
              numberOfLines={1}
            >
              {next.text}
            </AppText>
          </View>
          {data.steps.length > 0 ? (
            <AppText variant="caption" style={s.progressCount}>
              {`${doneCount}/${data.steps.length}`}
            </AppText>
          ) : null}
          <EventlyIcon name="chevron-right" size={20} color={HOME_NAVY} />
        </View>
        {data.steps.length > 0 ? (
          <View
            style={s.bar}
            accessible
            accessibilityLabel={data.stepsDoneLabel}
          >
            <View
              style={[
                s.barFill,
                { width: `${(doneCount / data.steps.length) * 100}%` },
              ]}
            />
          </View>
        ) : null}
      </View>

      <Modal
        visible={menuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuOpen(false)}
      >
        <Pressable style={s.menuOverlay} onPress={() => setMenuOpen(false)}>
          <Pressable style={s.menu} onPress={() => undefined}>
            <TouchableOpacity
              style={s.menuItem}
              onPress={() => {
                setMenuOpen(false);
                onPress();
              }}
              accessibilityRole="button"
            >
              <EventlyIcon
                name="view-dashboard-outline"
                size={20}
                color={HOME_NAVY}
              />
              <AppText variant="body" style={s.menuText}>
                {BOOKED_CTA}
              </AppText>
            </TouchableOpacity>
            {onMessageOrganizer ? (
              <TouchableOpacity
                style={[s.menuItem, s.menuItemDivider]}
                onPress={() => {
                  setMenuOpen(false);
                  onMessageOrganizer();
                }}
                accessibilityRole="button"
              >
                <EventlyIcon
                  name="chat-outline"
                  size={20}
                  color={BOOKED_STEP_DONE_COLOR}
                />
                <AppText variant="body" style={s.menuText} numberOfLines={1}>
                  {`Message ${data.organizerName}`}
                </AppText>
              </TouchableOpacity>
            ) : null}
            <TouchableOpacity
              style={[s.menuItem, s.menuItemDivider]}
              onPress={() => setMenuOpen(false)}
              accessibilityRole="button"
            >
              <AppText variant="body" style={s.menuCancel}>
                Cancel
              </AppText>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </TouchableOpacity>
  );

  /* In the row the list supplies the gutters and the gap; on its own the card
     still brings its own section spacing. */
  return inRow ? card : <View style={s.section}>{card}</View>;
}

export default BookedEventCard;
