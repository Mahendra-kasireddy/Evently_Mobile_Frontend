import { Image, Pressable, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { absoluteFileUrl } from '../../../services/urls';
import { MUTED, ev as s } from '../event.styles';
import type {
  GuestSummary,
  IdeaCounts,
  IdeaDTO,
  InvitationDTO,
} from '../types';

/** Where the invitation stands, in a word and a colour. */
function invitationState(invitation: InvitationDTO | null): {
  label: string;
  color: string;
  note: (organizer: string, guests: GuestSummary | null) => string;
} {
  if (!invitation) {
    return {
      label: 'Being designed',
      color: '#e8a317',
      note: organizer =>
        `${organizer} is crafting it — you’ll approve it before any guest sees it.`,
    };
  }
  if (invitation.status === 'sent') {
    return {
      label: 'Ready for your review',
      color: '#e8633a',
      note: () => 'Open it to approve it, or ask for changes.',
    };
  }
  return {
    label: 'Approved & live',
    color: '#1f9d6b',
    note: (_o, guests) =>
      guests && guests.total > 0
        ? `Sent to ${guests.sent} of ${guests.total} · ${guests.viewed} opened`
        : 'Your guest link is live — add guests to send it.',
  };
}

/** The invitation, as one row: its cover, where it stands, one line more. */
export function InvitationRow({
  invitation,
  guests,
  organizerName,
  onPress,
}: {
  invitation: InvitationDTO | null;
  guests: GuestSummary | null;
  organizerName: string | null;
  onPress: () => void;
}) {
  const state = invitationState(invitation);
  const cover =
    invitation?.details.heroMediaType === 'image'
      ? invitation.details.heroMediaUrl ?? ''
      : '';
  return (
    <Pressable
      style={s.row}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Invitation, ${state.label}`}
      testID="workspace-invitation"
    >
      <View style={[s.rowThumb, s.thumbInvite]}>
        {cover ? (
          <Image
            source={{ uri: absoluteFileUrl(cover) }}
            style={s.rowImage}
            resizeMode="cover"
          />
        ) : (
          <EventlyIcon name="email-heart-outline" size={26} color="#e8633a" />
        )}
      </View>
      <View style={s.rowText}>
        <AppText variant="body" style={s.rowTitle}>
          Invitation
        </AppText>
        <AppText variant="caption" style={[s.rowState, { color: state.color }]}>
          {state.label}
        </AppText>
        <AppText variant="caption" style={s.rowNote} numberOfLines={2}>
          {state.note(organizerName ?? 'Your organizer', guests)}
        </AppText>
      </View>
      <EventlyIcon name="chevron-right" size={22} color={MUTED} />
    </Pressable>
  );
}

/** The ideas board, as one row: its counts and the organizer's newest post. */
export function IdeasRow({
  counts,
  latest,
  organizerName,
  onPress,
}: {
  counts: IdeaCounts | null;
  latest: IdeaDTO | null;
  organizerName: string | null;
  onPress: () => void;
}) {
  const shared = counts?.shared ?? 0;
  const awaiting = counts?.awaitingApproval ?? 0;
  const line =
    shared > 0
      ? `${shared} ${shared === 1 ? 'idea' : 'ideas'} shared · ${
          counts?.planned ?? 0
        } planned`
      : 'Share themes, surprises and photos you love.';
  return (
    <Pressable
      style={s.row}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Ideas and planning. ${line}`}
      testID="workspace-ideas"
    >
      <View style={[s.rowThumb, s.thumbIdeas]}>
        <EventlyIcon name="lightbulb-on-outline" size={26} color="#7c4ddb" />
      </View>
      <View style={s.rowText}>
        <AppText variant="body" style={s.rowTitle}>
          Ideas & Planning
        </AppText>
        {awaiting > 0 ? (
          <AppText variant="caption" style={[s.rowState, s.stateAlert]}>
            {`${awaiting} awaiting your approval`}
          </AppText>
        ) : null}
        <AppText variant="caption" style={s.rowNote} numberOfLines={1}>
          {line}
        </AppText>
        {latest ? (
          <View style={s.quote}>
            <AppText variant="caption" style={s.rowNote} numberOfLines={2}>
              {`${latest.authorName || organizerName || 'Organizer'}: ${
                latest.text
              }`}
            </AppText>
          </View>
        ) : null}
      </View>
      <EventlyIcon name="chevron-right" size={22} color={MUTED} />
    </Pressable>
  );
}
