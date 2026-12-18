import { View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { OUI, OrgStatStrip } from '../../Shared/ui';
import { EARNINGS_COPY as COPY } from '../constants';
import { heroStyles as s } from '../styles';
import type { EarningsSummary } from '../types';

/**
 * The period's take-home, flat on the page like Home's overview: the net
 * figure with its change, then paid out · pending · booked · commission under
 * round grey marks.
 */
export function EarningsHero({ summary }: { summary: EarningsSummary }) {
  const up = summary.changeUp;
  return (
    <View>
      <View
        style={s.money}
        accessible
        accessibilityLabel={`${COPY.net} ${summary.net}`}
      >
        <AppText variant="caption" style={s.label}>
          {COPY.net}
        </AppText>
        <View style={s.amountRow}>
          <AppText variant="h1" style={s.amount}>
            {summary.net}
          </AppText>
          {summary.change ? (
            <View style={[s.change, up ? s.up : s.down]}>
              <EventlyIcon
                name={up ? 'trending-up' : 'trending-down'}
                size={13}
                color={up ? OUI.green : OUI.red}
              />
              <AppText
                variant="caption"
                style={[s.changeText, { color: up ? OUI.green : OUI.red }]}
              >
                {summary.change}
              </AppText>
            </View>
          ) : null}
        </View>
        <AppText variant="caption" style={s.label}>
          {COPY.netHint}
        </AppText>
      </View>

      <View style={s.strip}>
        <OrgStatStrip
          items={[
            {
              key: 'paid',
              icon: 'check-circle-outline',
              value: summary.paid,
              label: COPY.paidOut,
            },
            {
              key: 'pending',
              icon: 'clock-outline',
              value: summary.pending,
              label: COPY.pending,
            },
            {
              key: 'gross',
              icon: 'cash-multiple',
              value: summary.gross,
              label: COPY.gross,
            },
            {
              key: 'commission',
              icon: 'percent-outline',
              value: summary.commission,
              label: COPY.commissionShort(summary.rate),
            },
          ]}
        />
      </View>
    </View>
  );
}

export default EarningsHero;
