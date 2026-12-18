import { ActivityIndicator, Pressable, View } from 'react-native';
import { AppText } from '../../../Components';
import { OUI, OrgRow, OrgSectionHead, ui } from '../../Shared/ui';
import { SUBVENDORS_COPY as COPY } from '../constants';
import { pendingStyles as s } from '../styles';
import type { PendingItem } from '../types';

/** Invited numbers that haven't signed up yet, each with Cancel invite. */
export function PendingInvites({
  items,
  removingId,
  onCancel,
}: {
  items: PendingItem[];
  removingId: string | null;
  onCancel: (item: PendingItem) => void;
}) {
  if (!items.length) return null;
  return (
    <View style={s.wrap}>
      <OrgSectionHead title={COPY.pendingTitle} />
      <AppText variant="caption" style={s.hint}>
        {COPY.pendingHint}
      </AppText>
      <View style={ui.list}>
        {items.map((item, i) => {
          const busy = removingId === item.linkId;
          return (
            <OrgRow
              key={item.linkId}
              icon="email-fast-outline"
              tone="amber"
              title={item.phone}
              meta={[COPY.chip.pending, item.sentAgo]
                .filter(Boolean)
                .join(' · ')}
              last={i === items.length - 1}
              right={
                busy ? (
                  <ActivityIndicator size="small" color={OUI.red} />
                ) : (
                  <Pressable
                    onPress={() => onCancel(item)}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel={`${COPY.cancelInvite} ${item.phone}`}
                  >
                    <AppText variant="bodySmall" style={s.cancelText}>
                      {COPY.cancelInvite}
                    </AppText>
                  </Pressable>
                )
              }
            />
          );
        })}
      </View>
    </View>
  );
}

export default PendingInvites;
