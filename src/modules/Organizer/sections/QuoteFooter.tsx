import { TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, EventlyIcon } from '../../../Components';
import { ORGANIZER_COPY as COPY } from '../constants';
import { footerStyles as s } from '../styles';

interface QuoteFooterProps {
  /** "₹6.5L – 8L" — dropped when there is no published estimate. */
  typicalLabel: string;
  /** Their own median reply time. 0 drops the line rather than promising "0h". */
  responseHours: number;
  hasRequested: boolean;
  isRequesting: boolean;
  errorMessage: string | null;
  onPress: () => void;
}

/**
 * The foot of the profile, like the event page's: what they typically cost
 * (or how fast they reply) on the left, and one orange "Request a quote"
 * pill on the right. Messaging lives in the hero's Message button.
 *
 * Once a request has gone out the button becomes a receipt — pressing it
 * again would raise a second request for the same event.
 */
export function QuoteFooter({
  typicalLabel,
  responseHours,
  hasRequested,
  isRequesting,
  errorMessage,
  onPress,
}: QuoteFooterProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      {errorMessage ? (
        <AppText variant="caption" style={s.error}>
          {errorMessage}
        </AppText>
      ) : null}
      <View style={s.row}>
        <View style={s.left}>
          {typicalLabel ? (
            <>
              <AppText variant="caption" style={s.typicalLabel}>
                {COPY.typical}
              </AppText>
              <AppText variant="h3" style={s.typicalValue} numberOfLines={1}>
                {typicalLabel}
              </AppText>
            </>
          ) : null}
          {responseHours > 0 ? (
            <View style={s.replyRow}>
              <View style={s.dot} />
              <AppText
                variant="caption"
                style={s.reassurance}
                numberOfLines={1}
              >
                {COPY.usuallyReplies(responseHours)}
              </AppText>
            </View>
          ) : null}
        </View>

        <TouchableOpacity
          style={[s.cta, isRequesting && s.ctaBusy, hasRequested && s.ctaDone]}
          activeOpacity={0.85}
          disabled={isRequesting || hasRequested}
          onPress={onPress}
          accessibilityRole="button"
          accessibilityState={{ disabled: isRequesting || hasRequested }}
          accessibilityLabel={hasRequested ? COPY.requested : COPY.requestQuote}
          testID="organizer-request-quote"
        >
          {hasRequested ? (
            <EventlyIcon name="check" size={16} color="#6b7385" />
          ) : null}
          <AppText
            variant="buttonSmall"
            style={[s.ctaText, hasRequested && s.ctaDoneText]}
            numberOfLines={1}
          >
            {hasRequested
              ? COPY.requested
              : isRequesting
              ? COPY.requesting
              : COPY.requestQuote}
          </AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default QuoteFooter;
