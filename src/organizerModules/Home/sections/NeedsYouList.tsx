import { StyleSheet, View } from 'react-native';
import { AppText, EventlyIcon, PressableScale } from '../../../Components';
import { spacing, typography } from '../../../theme';
import { OrgSectionHead, TONE, type OuiTone } from '../../Shared/ui';
import { HOME_COPY as COPY } from '../constants';

/**
 * What customers are waiting on, as two bright tiles side by side: enquiries
 * to quote (orange) and bookings to confirm (blue) — a big number, what it
 * means, and the action. Tap to clear it.
 */
export function NeedsYouList({
  toQuote,
  toConfirm,
  onQuote,
  onConfirm,
}: {
  toQuote: number;
  toConfirm: number;
  onQuote: () => void;
  onConfirm: () => void;
}) {
  const tiles: Array<{
    key: string;
    count: number;
    icon: string;
    label: string;
    action: string;
    tone: OuiTone;
    onPress: () => void;
  }> = [];
  if (toQuote > 0)
    tiles.push({
      key: 'quote',
      count: toQuote,
      icon: 'message-reply-text-outline',
      label: COPY.toQuote(toQuote),
      action: COPY.needsQuote,
      tone: 'accent',
      onPress: onQuote,
    });
  if (toConfirm > 0)
    tiles.push({
      key: 'confirm',
      count: toConfirm,
      icon: 'calendar-alert',
      label: COPY.toConfirm(toConfirm),
      action: COPY.needsConfirm,
      tone: 'blue',
      onPress: onConfirm,
    });

  return (
    <View>
      <OrgSectionHead title={COPY.needsTitle} />
      <View style={s.row}>
        {tiles.map(t => {
          const tone = TONE[t.tone];
          return (
            <PressableScale
              key={t.key}
              style={[s.tile, { backgroundColor: tone.soft }]}
              containerStyle={s.wrap}
              onPress={t.onPress}
              accessibilityRole="button"
              accessibilityLabel={`${t.count} ${t.label}. ${t.action}`}
              testID={`org-needs-${t.key}`}
            >
              <View style={s.head}>
                <AppText variant="h1" style={[s.count, { color: tone.ink }]}>
                  {String(t.count)}
                </AppText>
                <View style={[s.mark, { backgroundColor: tone.ink }]}>
                  <EventlyIcon name={t.icon} size={18} color="#ffffff" />
                </View>
              </View>
              <AppText variant="bodySmall" style={s.label} numberOfLines={2}>
                {t.label}
              </AppText>
              <View style={s.action}>
                <AppText
                  variant="caption"
                  style={[s.actionText, { color: tone.ink }]}
                >
                  {t.action}
                </AppText>
                <EventlyIcon name="arrow-right" size={14} color={tone.ink} />
              </View>
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.s12,
    paddingHorizontal: spacing.md,
  },
  wrap: { flex: 1 },
  tile: { borderRadius: 20, padding: spacing.md, gap: 4, minHeight: 132 },
  head: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  count: { ...typography.h1 },
  mark: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: '#0e1a33', ...typography.bodySmall, fontWeight: '600' },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 'auto',
  },
  actionText: { ...typography.caption, fontWeight: '700' },
});

export default NeedsYouList;
