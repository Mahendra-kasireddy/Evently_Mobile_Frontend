import {
  ActivityIndicator,
  Pressable,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { GUEST_COPY as COPY, GUEST_ORANGE } from '../constants';
import { rowStyles as s } from '../styles';
import type { GuestRowViewModel } from '../types';

interface GuestRowProps {
  guest: GuestRowViewModel;
  onEdit: () => void;
  onInvite: () => void;
  /** True while this guest's invite is being sent. */
  inviting: boolean;
  /** No divider under the last row. */
  last?: boolean;
}

/**
 * One guest, as a plain list row: their initials, name and number, and the
 * invite pill on the right. Tap the row to edit them; tap the pill to send
 * the invitation — "Invite" until sent, then "Invited", then "Opened"
 * (each still re-sends on a tap).
 */
export function GuestRow({
  guest,
  onEdit,
  onInvite,
  inviting,
  last,
}: GuestRowProps) {
  const state = guest.status ?? 'new';
  const label =
    state === 'opened'
      ? COPY.inviteOpened
      : state === 'invited'
      ? COPY.inviteSent
      : COPY.invite;
  return (
    <Pressable
      style={({ pressed }) => [s.row, !last && s.rowRule, pressed && s.pressed]}
      onPress={onEdit}
      accessibilityRole="button"
      accessibilityLabel={`Edit ${guest.name}`}
      testID={`guest-row-${guest.id}`}
    >
      <View style={[s.avatar, { backgroundColor: guest.avatarColor }]}>
        <AppText variant="body" style={s.avatarText}>
          {guest.initials}
        </AppText>
      </View>

      <View style={s.text}>
        <AppText variant="body" style={s.name} numberOfLines={1}>
          {guest.name}
        </AppText>
        <AppText variant="bodySmall" style={s.meta} numberOfLines={1}>
          {guest.metaLine}
        </AppText>
      </View>

      <TouchableOpacity
        style={[
          s.pill,
          state === 'invited' && s.pillSent,
          state === 'opened' && s.pillOpened,
        ]}
        onPress={onInvite}
        disabled={inviting}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel={
          state === 'new'
            ? `Invite ${guest.name}`
            : `${label}. Send ${guest.name} the invitation again`
        }
        testID={`guest-invite-${guest.id}`}
      >
        {inviting ? (
          <ActivityIndicator
            size="small"
            color={state === 'new' ? '#ffffff' : GUEST_ORANGE}
          />
        ) : (
          <>
            {state !== 'new' ? (
              <EventlyIcon
                name={state === 'opened' ? 'eye-check-outline' : 'check'}
                size={13}
                color={state === 'opened' ? '#13744f' : GUEST_ORANGE}
              />
            ) : null}
            <AppText
              variant="caption"
              style={[
                s.pillText,
                state === 'invited' && s.pillTextSent,
                state === 'opened' && s.pillTextOpened,
              ]}
            >
              {label}
            </AppText>
          </>
        )}
      </TouchableOpacity>
    </Pressable>
  );
}

export default GuestRow;
