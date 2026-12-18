import { StyleSheet, View } from 'react-native';
import { EventlyIcon } from '../../../Components';
import { spacing } from '../../../theme';
import { OUI, OrgRow, OrgSectionHead, ui } from '../../Shared/ui';
import { HOME_COPY as COPY } from '../constants';
import type { TierModel } from '../types';

const MEDAL: Record<string, string> = {
  Silver: '#8a93a1',
  Gold: '#d99a1e',
  Platinum: '#5a76c4',
};

/** The tier as one row: a medal, the tier, how far to the next one. */
export function TierCard({
  tier,
  onPress,
}: {
  tier: TierModel;
  onPress: () => void;
}) {
  const ink = MEDAL[tier.tier] ?? MEDAL.Silver;
  return (
    <View>
      <OrgSectionHead title={COPY.tierTitle} />
      <View style={ui.list}>
        <OrgRow
          mark={
            <View style={[ui.rowMark, { backgroundColor: OUI.well }]}>
              <EventlyIcon name="medal-outline" size={22} color={ink} />
            </View>
          }
          title={`${tier.tier} partner`}
          meta={tier.line}
          onPress={onPress}
          last
          accessibilityLabel={`${tier.tier}. ${tier.line}`}
        />
        <View style={s.track}>
          <View
            style={[
              s.fill,
              {
                width: `${Math.round(tier.progress * 100)}%`,
                backgroundColor: ink,
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: OUI.well,
    overflow: 'hidden',
    marginLeft: 56,
    marginTop: -spacing.xs,
  },
  fill: { height: 6, borderRadius: 3 },
});

export default TierCard;
