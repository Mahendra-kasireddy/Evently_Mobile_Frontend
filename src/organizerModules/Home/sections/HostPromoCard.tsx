import { Image, StyleSheet, View } from 'react-native';
import { AppText, PressableScale } from '../../../Components';
import { spacing, typography } from '../../../theme';
import { EVENT_PHOTO } from '../../Events/design';
import { OUI } from '../../Shared/ui';
import { HOME_COPY } from '../constants';
import { PhotoShade } from './NextEventCard';

const COPY = HOME_COPY.promo;

/**
 * With nothing booked yet: a party photo and one invitation — host your own
 * ticketed event and get seen. Opens Public events.
 */
export function HostPromoCard({ onPress }: { onPress: () => void }) {
  return (
    <PressableScale
      style={s.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${COPY.title}. ${COPY.action}`}
      testID="org-home-promo"
    >
      <Image
        source={EVENT_PHOTO.birthday}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <PhotoShade id="orgPromoShade" />
      <View style={s.text}>
        <AppText variant="h2" style={s.title}>
          {COPY.title}
        </AppText>
        <AppText variant="caption" style={s.body}>
          {COPY.body}
        </AppText>
        <View style={s.button}>
          <AppText variant="bodySmall" style={s.buttonText}>
            {COPY.action}
          </AppText>
        </View>
      </View>
    </PressableScale>
  );
}

const s = StyleSheet.create({
  card: {
    height: 210,
    marginHorizontal: spacing.md,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: OUI.ink,
    justifyContent: 'flex-end',
    padding: spacing.md,
  },
  text: { gap: 4 },
  title: { color: '#ffffff', ...typography.h2 },
  body: { color: 'rgba(255,255,255,0.88)', ...typography.caption },
  button: {
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
    height: 36,
    paddingHorizontal: spacing.md,
    borderRadius: 18,
    justifyContent: 'center',
    backgroundColor: OUI.accent,
  },
  buttonText: { color: '#ffffff', ...typography.bodySmall, fontWeight: '700' },
});

export default HostPromoCard;
