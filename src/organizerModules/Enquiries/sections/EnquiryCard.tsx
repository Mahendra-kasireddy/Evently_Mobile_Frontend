import { Image, View } from 'react-native';
import {
  AppText,
  EventlyIcon,
  GradientFill,
  PressableScale,
} from '../../../Components';
import { EVENT_PHOTO, PHOTO_SCRIM } from '../../Events/design';
import { ENQUIRIES_COPY as COPY } from '../constants';
import {
  AVATAR_TINTS,
  FACT_TINT,
  ORG_ACTION_GRADIENT,
  ORG_INK,
} from '../design';
import { cardStyles as s, chipToneStyles } from '../styles';
import type { EnquiryItem } from '../types';

const MAX_TAGS = 3;

function tintFor(id: string): [string, string] {
  let sum = 0;
  for (let i = 0; i < id.length; i += 1) sum += id.charCodeAt(i);
  return AVATAR_TINTS[sum % AVATAR_TINTS.length];
}

/**
 * One enquiry, in the same family as the event cards: the occasion's photo
 * on top with the occasion, the reply chip, and who is asking; then the
 * brief's three facts — date, guests, budget — side by side, the services
 * wanted, and the one thing to do. The whole card opens the quote.
 */
export function EnquiryCard({
  item,
  onOpen,
}: {
  item: EnquiryItem;
  onOpen: () => void;
}) {
  const tone = chipToneStyles[item.chip.tone];
  const primary = item.stage === 'new' || item.stage === 'draft';
  const extraTags = item.categories.length - MAX_TAGS;

  const facts: Array<{
    key: keyof typeof FACT_TINT;
    icon: string;
    label: string;
    value: string;
  }> = [
    {
      key: 'date',
      icon: 'calendar-blank-outline',
      label: COPY.factDate,
      value: item.when,
    },
    {
      key: 'guests',
      icon: 'account-group-outline',
      label: COPY.factGuests,
      value: item.guests ? COPY.guests(item.guests) : '',
    },
    {
      key: 'budget',
      icon: 'wallet-outline',
      label: COPY.factBudget,
      value: item.budget,
    },
  ];

  const shownFacts = facts.filter(f => f.value);

  return (
    <PressableScale
      style={s.card}
      onPress={onOpen}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}${
        item.occasion ? `, ${item.occasion}` : ''
      }. ${item.chip.label}. ${item.action}`}
    >
      <View style={s.media}>
        <Image
          source={
            item.photoUri ? { uri: item.photoUri } : EVENT_PHOTO[item.art]
          }
          style={s.photo}
          resizeMode="cover"
        />
        <GradientFill
          colors={PHOTO_SCRIM}
          opacities={[0.15, 0.8]}
          direction="down"
        />

        <View style={s.topRow}>
          {item.occasion ? (
            <View style={s.occasion}>
              <AppText variant="label" style={s.occasionText} numberOfLines={1}>
                {item.occasion}
              </AppText>
            </View>
          ) : (
            <View />
          )}
          <View style={[s.chip, tone.box]}>
            <AppText variant="label" style={[s.chipText, tone.text]}>
              {item.chip.label}
            </AppText>
          </View>
        </View>

        <View style={s.who}>
          <View style={s.avatar}>
            <GradientFill colors={tintFor(item.id)} direction="diagonal" />
            <AppText variant="bodySmall" style={s.initials}>
              {item.initials}
            </AppText>
          </View>
          <View style={s.whoText}>
            <AppText variant="h3" style={s.title} numberOfLines={1}>
              {item.title}
            </AppText>
            <AppText variant="caption" style={s.where} numberOfLines={1}>
              {[item.where, item.receivedAgo].filter(Boolean).join('  •  ')}
            </AppText>
          </View>
        </View>
      </View>

      <View style={s.body}>
        {shownFacts.length ? (
          <View style={s.facts}>
            {shownFacts.map(f => (
              <View
                key={f.key}
                style={s.fact}
                accessible
                accessibilityLabel={`${f.label}: ${f.value}`}
              >
                <EventlyIcon
                  name={f.icon}
                  size={16}
                  color={FACT_TINT[f.key].ink}
                />
                <AppText
                  variant="bodySmall"
                  style={s.factValue}
                  numberOfLines={1}
                >
                  {f.value}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}

        {item.categories.length ? (
          <View style={s.tags}>
            {item.categories.slice(0, MAX_TAGS).map(c => (
              <View key={c} style={s.tag}>
                <AppText variant="label" style={s.tagText}>
                  {c}
                </AppText>
              </View>
            ))}
            {extraTags > 0 ? (
              <View style={s.tag}>
                <AppText variant="label" style={s.tagText}>
                  {`+${extraTags}`}
                </AppText>
              </View>
            ) : null}
          </View>
        ) : null}

        <View style={s.foot}>
          {item.quoteTotal ? (
            <View style={s.quote}>
              <AppText variant="label" style={s.quoteLabel}>
                {COPY.yourQuote}
              </AppText>
              <AppText variant="h3" style={s.quoteValue}>
                {item.quoteTotal}
              </AppText>
            </View>
          ) : null}
          <View
            style={[
              s.button,
              !primary && s.buttonGhost,
              !item.quoteTotal && s.buttonWide,
            ]}
          >
            {primary ? (
              <GradientFill colors={ORG_ACTION_GRADIENT} direction="across" />
            ) : null}
            <AppText
              variant="bodySmall"
              style={[s.buttonText, !primary && s.buttonTextGhost]}
            >
              {item.action}
            </AppText>
            <EventlyIcon
              name="arrow-right"
              size={16}
              color={primary ? '#ffffff' : ORG_INK.ink}
            />
          </View>
        </View>
      </View>
    </PressableScale>
  );
}

export default EnquiryCard;
