import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EventlyIcon, PressableScale } from '../../../Components';
import { colors } from '../../../theme';
import { GUEST_ORANGE } from '../constants';

/**
 * "Add a guest", as a round button floating over the bottom right — the same
 * shape as the workspace's message button: a white ring, the action inside.
 */
export function AddFab({ onPress }: { onPress: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <PressableScale
      style={[styles.fab, { bottom: Math.max(insets.bottom, 12) + 16 }]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Add a guest"
      testID="guest-add-fab"
    >
      <View style={styles.inner}>
        <EventlyIcon name="plus" size={28} color="#ffffff" />
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 16,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#f3e7e1',
    shadowColor: '#1b1446',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  inner: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: GUEST_ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AddFab;
