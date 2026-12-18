import { View } from 'react-native';
import { AppText } from '../../../Components';
import { OrgEmpty, OrgPill, OrgRow, OrgSectionHead, ui } from '../../Shared/ui';
import { EARNINGS_COPY as COPY } from '../constants';
import { paymentStyles as s, styles as base } from '../styles';
import type { PaymentItem } from '../types';

/** Every booking in the period: what it was worth, what the organizer gets, and whether it is paid out. */
export function PaymentsList({
  payments,
  hasAny,
}: {
  payments: PaymentItem[];
  hasAny: boolean;
}) {
  return (
    <View style={base.sectionFlush}>
      <OrgSectionHead title={COPY.payments} />
      {payments.length === 0 ? (
        <OrgEmpty
          icon="wallet-outline"
          title={hasAny ? COPY.paymentsEmpty : COPY.noneTitle}
          text={hasAny ? COPY.paymentsEmptyHint : COPY.noneBody}
        />
      ) : (
        <View style={ui.list}>
          {payments.map((p, i) => (
            <OrgRow
              key={p.id}
              icon={p.paid ? 'check' : 'clock-outline'}
              tone={p.paid ? 'green' : 'amber'}
              title={p.customerName}
              meta={[p.ref, p.date].filter(Boolean).join(' · ')}
              last={i === payments.length - 1}
              accessibilityLabel={`${p.customerName}, ${p.amount}, ${
                p.paid ? COPY.paid : COPY.pendingChip
              }`}
              right={
                <View style={s.side}>
                  <AppText variant="body" style={s.amount}>
                    {p.amount}
                  </AppText>
                  <AppText variant="caption" style={s.net}>
                    {p.net}
                  </AppText>
                  <OrgPill
                    label={p.paid ? COPY.paid : COPY.pendingChip}
                    tone={p.paid ? 'green' : 'amber'}
                  />
                </View>
              }
            />
          ))}
        </View>
      )}
    </View>
  );
}

export default PaymentsList;
