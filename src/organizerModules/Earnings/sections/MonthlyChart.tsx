import { View } from 'react-native';
import { AppText } from '../../../Components';
import { OrgSectionHead } from '../../Shared/ui';
import { EARNINGS_COPY as COPY } from '../constants';
import { CHART_HEIGHT, chartStyles as s, styles as base } from '../styles';
import type { MonthBar } from '../types';

/** Six months of bookings as bars; this month in orange, with its total. */
export function MonthlyChart({ bars }: { bars: MonthBar[] }) {
  const empty = bars.every(b => b.amount <= 0);
  return (
    <View style={base.section}>
      <OrgSectionHead title={COPY.monthly} />
      <View style={base.card}>
        {empty ? (
          <AppText variant="bodySmall" style={s.empty}>
            {COPY.monthlyEmpty}
          </AppText>
        ) : (
          <View style={s.bars}>
            {bars.map(bar => (
              <View
                key={bar.label}
                style={s.col}
                accessible
                accessibilityLabel={`${bar.label}: ${bar.short || '₹0'}`}
              >
                {bar.current && bar.short ? (
                  <AppText variant="label" style={s.top}>
                    {bar.short}
                  </AppText>
                ) : null}
                <View
                  style={[
                    s.bar,
                    bar.current && s.barOn,
                    {
                      height: Math.max(
                        6,
                        Math.round(bar.height * CHART_HEIGHT),
                      ),
                    },
                  ]}
                />
                <AppText
                  variant="label"
                  style={[s.label, bar.current && s.labelOn]}
                >
                  {bar.label}
                </AppText>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

export default MonthlyChart;
