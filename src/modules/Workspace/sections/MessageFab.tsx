import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, EventlyIcon, PressableScale } from '../../../Components';
import { colors, typography } from '../../../theme';

const ACCENT = '#7c4ddb';

/**
 * "Message your organizer", as a round button floating over the bottom right
 * of the workspace — the organizer's initial in their colour, with a small
 * chat badge so it reads as a way to talk, not a profile picture.
 */
export function MessageFab({
  name,
  initials,
  color,
  busy,
  onPress,
}: {
  name: string;
  initials: string;
  color: string;
  /** True while the conversation is being opened. */
  busy: boolean;
  onPress: () => void;
}) {
  const insets = useSafeAreaInsets();
  return (
    <PressableScale
      style={[styles.fab, { bottom: Math.max(insets.bottom, 12) + 16 }]}
      onPress={onPress}
      disabled={busy}
      accessibilityRole="button"
      accessibilityLabel={`Message ${name}`}
      testID="workspace-message-fab"
    >
      <View style={[styles.face, { backgroundColor: color || ACCENT }]}>
        {busy ? (
          <ActivityIndicator size="small" color="#ffffff" />
        ) : (
          <AppText variant="h3" style={styles.initial}>
            {(initials || name).slice(0, 1).toUpperCase()}
          </AppText>
        )}
      </View>
      <View style={styles.badge}>
        <EventlyIcon name="message-text" size={12} color="#ffffff" />
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 16,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ece6f7',
    shadowColor: '#1b1446',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  face: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: { color: '#ffffff', ...typography.h3 },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.background,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MessageFab;
