import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { AppText } from '../../../Components';
import { spacing, typography } from '../../../theme';
import { OUI } from '../../Shared/ui';
import { PROFILE_COPY } from '../constants';
import type { SwitchIdentity } from '../types';

const COPY = PROFILE_COPY.switchConfirm;

/**
 * Before leaving for the customer app: who they will be there — photo and
 * name — and Cancel or Continue. Continue saves anything missing from the
 * account and switches; Cancel stays on the organizer side.
 */
export function SwitchConfirm({
  identity,
  busy,
  onConfirm,
  onCancel,
}: {
  identity: SwitchIdentity | null;
  busy: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [identity?.photoUri]);
  if (!identity) return null;
  const showPhoto = identity.photoUri !== '' && !failed;
  const complete = identity.name !== '' && identity.photoUri !== '';

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={busy ? undefined : onCancel}
    >
      <View style={s.backdrop}>
        <View
          style={s.card}
          accessibilityViewIsModal
          accessibilityLabel={COPY.title}
        >
          <View style={s.ring}>
            <View style={s.avatar}>
              {showPhoto ? (
                <Image
                  source={{ uri: identity.photoUri }}
                  style={s.image}
                  onError={() => setFailed(true)}
                  accessibilityIgnoresInvertColors
                />
              ) : (
                <AppText variant="h2" style={s.initials}>
                  {identity.initials}
                </AppText>
              )}
            </View>
          </View>

          <AppText variant="h3" style={s.title} accessibilityRole="header">
            {COPY.title}
          </AppText>
          {identity.name ? (
            <AppText variant="body" style={s.name} numberOfLines={1}>
              {COPY.as(identity.name)}
            </AppText>
          ) : null}
          <AppText variant="bodySmall" style={s.body}>
            {complete ? COPY.body : COPY.bodyIncomplete}
          </AppText>

          <View style={s.actions}>
            <Pressable
              style={({ pressed }) => [s.button, s.ghost, pressed && s.pressed]}
              onPress={onCancel}
              disabled={busy}
              accessibilityRole="button"
              accessibilityLabel={COPY.cancel}
              testID="switch-cancel"
            >
              <AppText variant="bodySmall" style={s.ghostText}>
                {COPY.cancel}
              </AppText>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                s.button,
                s.solid,
                (pressed || busy) && s.pressed,
              ]}
              onPress={onConfirm}
              disabled={busy}
              accessibilityRole="button"
              accessibilityLabel={COPY.confirm}
              accessibilityState={{ busy, disabled: busy }}
              testID="switch-confirm"
            >
              {busy ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <AppText variant="bodySmall" style={s.solidText}>
                  {COPY.confirm}
                </AppText>
              )}
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    backgroundColor: 'rgba(14,26,51,0.55)',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: 24,
    backgroundColor: OUI.page,
  },
  ring: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 2,
    borderColor: OUI.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: OUI.accentSoft,
  },
  image: { width: '100%', height: '100%' },
  initials: { color: OUI.accent, ...typography.h2 },
  title: {
    color: OUI.ink,
    ...typography.h3,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  name: {
    color: OUI.accent,
    ...typography.body,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 4,
  },
  body: {
    color: OUI.muted,
    ...typography.bodySmall,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.s12,
    alignSelf: 'stretch',
    marginTop: spacing.lg,
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghost: { borderWidth: 1, borderColor: OUI.hairline },
  ghostText: { color: OUI.ink, ...typography.bodySmall, fontWeight: '600' },
  solid: { backgroundColor: OUI.accent },
  solidText: { color: '#ffffff', ...typography.bodySmall, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});

export default SwitchConfirm;
