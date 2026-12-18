import { Image, StyleSheet, View } from 'react-native';
import { AppText, EventlyIcon, PressableScale } from '../../../Components';
import { spacing, typography } from '../../../theme';
import { EVENT_PHOTO } from '../../Events/design';
import { OUI, OrgPill, type OuiTone } from '../../Shared/ui';
import { ENQUIRIES_COPY as COPY } from '../constants';
import type { ChipTone, EnquiryItem } from '../types';

const MAX_TAGS = 2;

/** The enquiry's status chip, on the app's one set of status colours. */
const TONE_OF: Record<ChipTone, OuiTone> = {
  violet: 'accent',
  amber: 'amber',
  red: 'red',
  green: 'green',
  grey: 'neutral',
  blue: 'blue',
};

/**
 * One enquiry, in the customer app's card language: a white card with a
 * hairline, the occasion's photo as a small rounded thumb, who and where,
 * a soft status pill; then when · guests · budget on one icon line, the
 * services asked for, and the one action — solid orange while a quote is
 * owed, outlined once it has been sent.
 */
export function EnquiryCard({
  item,
  onOpen,
}: {
  item: EnquiryItem;
  onOpen: () => void;
}) {
  const primary = item.stage === 'new' || item.stage === 'draft';
  const facts = [
    item.when ? { icon: 'calendar-blank-outline', text: item.when } : null,
    item.guests
      ? { icon: 'account-group-outline', text: COPY.guests(item.guests) }
      : null,
    item.budget ? { icon: 'wallet-outline', text: item.budget } : null,
    // The specifics the customer added — venue first, it changes the price most.
    ...item.specs,
  ].filter((f): f is { icon: string; text: string } => f !== null);
  const extra = item.categories.length - MAX_TAGS;
  const services =
    item.categories.slice(0, MAX_TAGS).join(', ') +
    (extra > 0 ? ` +${extra}` : '');

  return (
    <PressableScale
      style={s.card}
      onPress={onOpen}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}${
        item.occasion ? `, ${item.occasion}` : ''
      }. ${item.chip.label}. ${item.action}`}
      testID={`enquiry-${item.id}`}
    >
      <View style={s.head}>
        <Image
          source={
            item.photoUri ? { uri: item.photoUri } : EVENT_PHOTO[item.art]
          }
          style={s.thumb}
          resizeMode="cover"
        />
        <View style={s.who}>
          <AppText variant="body" style={s.title} numberOfLines={1}>
            {item.title}
          </AppText>
          <AppText variant="caption" style={s.meta} numberOfLines={1}>
            {[item.occasion, item.where].filter(Boolean).join(' · ')}
          </AppText>
          {item.receivedAgo ? (
            <AppText variant="caption" style={s.faint} numberOfLines={1}>
              {item.receivedAgo}
            </AppText>
          ) : null}
        </View>
        <OrgPill label={item.chip.label} tone={TONE_OF[item.chip.tone]} />
      </View>

      {facts.length ? (
        <View style={s.facts}>
          {facts.map(f => (
            <View key={`${f.icon}-${f.text}`} style={s.fact}>
              <EventlyIcon name={f.icon} size={15} color={OUI.muted} />
              <AppText variant="caption" style={s.factText} numberOfLines={1}>
                {f.text}
              </AppText>
            </View>
          ))}
        </View>
      ) : null}

      {services ? (
        <AppText variant="caption" style={s.services} numberOfLines={1}>
          {services}
        </AppText>
      ) : null}

      <View style={s.foot}>
        {item.quoteTotal ? (
          <View style={s.quote}>
            <AppText variant="caption" style={s.faint}>
              {COPY.yourQuote}
            </AppText>
            <AppText variant="body" style={s.quoteValue}>
              {item.quoteTotal}
            </AppText>
          </View>
        ) : (
          <View style={s.quote} />
        )}
        <View style={[s.button, primary ? s.buttonSolid : s.buttonGhost]}>
          <AppText
            variant="caption"
            style={[s.buttonText, primary ? s.onSolid : s.onGhost]}
          >
            {item.action}
          </AppText>
          <EventlyIcon
            name="arrow-right"
            size={14}
            color={primary ? '#ffffff' : OUI.accent}
          />
        </View>
      </View>
    </PressableScale>
  );
}

const s = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.s12,
    padding: spacing.s12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: OUI.hairline,
    backgroundColor: OUI.page,
    gap: spacing.s12,
  },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.s12 },
  thumb: { width: 52, height: 52, borderRadius: 14, backgroundColor: OUI.well },
  who: { flex: 1, gap: 1 },
  title: { color: OUI.ink, ...typography.body, fontWeight: '600' },
  meta: { color: OUI.muted, ...typography.caption },
  faint: { color: OUI.faint, ...typography.caption },
  facts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: spacing.md,
    rowGap: 4,
  },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  factText: { color: OUI.ink, ...typography.caption },
  services: { color: OUI.muted, ...typography.caption, marginTop: -4 },
  foot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.s12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e4e2ea',
  },
  quote: { flex: 1 },
  quoteValue: { color: OUI.ink, ...typography.body, fontWeight: '700' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 17,
  },
  buttonSolid: { backgroundColor: OUI.accent },
  buttonGhost: { borderWidth: 1.5, borderColor: OUI.accent },
  buttonText: { ...typography.caption, fontWeight: '600' },
  onSolid: { color: '#ffffff' },
  onGhost: { color: OUI.accent },
});

export default EnquiryCard;
