import { View } from 'react-native';
import { OrgRow, ui } from '../../Shared/ui';
import { EARNINGS_COPY as COPY } from '../constants';
import { styles as base } from '../styles';

/** The way to Coupons, which sits with Earnings. */
export function CouponsCard({ onPress }: { onPress: () => void }) {
  return (
    <View style={[base.sectionFlush, ui.list]}>
      <OrgRow
        icon="ticket-percent-outline"
        tone="accent"
        title={COPY.coupons}
        meta={COPY.couponsHint}
        onPress={onPress}
        last
      />
    </View>
  );
}

export default CouponsCard;
