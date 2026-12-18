import { View } from 'react-native';
import { AppText, EventlyIcon, PressableScale } from '../../../Components';
import { HOME_COPY as COPY } from '../constants';
import { OUI, TONE } from '../../Shared/ui';
import { goLiveStyles as s } from '../styles';
import type { GoLiveCardModel } from '../types';

/**
 * Where the organizer is on the way to going live — one card, one tap.
 *
 * Setup: a progress bar and the next step; the card opens setup at that step.
 * Waiting on review, rejected, or live without bank details: a short note.
 * Live with bank details on file: no card at all.
 */
export function GoLiveCard({
  model,
  onPress,
}: {
  model: Exclude<GoLiveCardModel, null>;
  onPress: () => void;
}) {
  if (model.kind === 'setup' || model.kind === 'changes') {
    const changes = model.kind === 'changes';
    const nextLine = model.readyToSubmit
      ? COPY.readyToSubmit
      : model.nextStepTitle
      ? COPY.next(model.nextStepTitle)
      : '';
    return (
      <PressableScale
        style={s.card}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${
          changes ? COPY.changesTitle : COPY.goLiveTitle
        }. ${COPY.progress(model.done, model.total)}`}
      >
        <View style={s.head}>
          <View
            style={[
              s.badge,
              { backgroundColor: changes ? TONE.amber.soft : TONE.accent.soft },
            ]}
          >
            <EventlyIcon
              name={changes ? 'alert-outline' : 'rocket-launch-outline'}
              size={22}
              color={changes ? TONE.amber.ink : TONE.accent.ink}
            />
          </View>
          <View style={s.headText}>
            <AppText variant="h3" style={s.title}>
              {changes ? COPY.changesTitle : COPY.goLiveTitle}
            </AppText>
            <AppText variant="bodySmall" style={s.body} numberOfLines={2}>
              {model.note}
            </AppText>
          </View>
          <EventlyIcon name="chevron-right" size={22} color={OUI.accent} />
        </View>
        <View style={s.track}>
          <View style={[s.fill, { width: `${Math.max(4, model.percent)}%` }]} />
        </View>
        <View style={s.footer}>
          <AppText variant="caption" style={s.count}>
            {COPY.progress(model.done, model.total)}
          </AppText>
          {nextLine ? (
            <AppText variant="caption" style={s.next} numberOfLines={1}>
              {nextLine}
            </AppText>
          ) : (
            <AppText variant="caption" style={s.percent}>
              {`${model.percent}%`}
            </AppText>
          )}
        </View>
      </PressableScale>
    );
  }

  const note =
    model.kind === 'submitted'
      ? {
          icon: 'clock-outline',
          tone: TONE.blue,
          title: COPY.submittedTitle,
          body: COPY.submittedBody,
        }
      : model.kind === 'payout'
      ? {
          icon: 'bank-outline',
          tone: TONE.green,
          title: COPY.payoutTitle,
          body: COPY.payoutBody,
        }
      : {
          icon: 'close-circle-outline',
          tone: TONE.red,
          title: COPY.rejectedTitle,
          body: model.note,
        };
  // Only the bank-details nudge leads somewhere; the others are information.
  const tappable = model.kind === 'payout';

  const content = (
    <View style={s.head}>
      <View style={[s.badge, { backgroundColor: note.tone.soft }]}>
        <EventlyIcon name={note.icon} size={22} color={note.tone.ink} />
      </View>
      <View style={s.headText}>
        <AppText variant="h3" style={s.title}>
          {note.title}
        </AppText>
        <AppText variant="bodySmall" style={s.body}>
          {note.body}
        </AppText>
      </View>
      {tappable ? (
        <EventlyIcon name="chevron-right" size={22} color={OUI.accent} />
      ) : null}
    </View>
  );

  return tappable ? (
    <PressableScale
      style={s.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={note.title}
    >
      {content}
    </PressableScale>
  ) : (
    <View style={s.card}>{content}</View>
  );
}

export default GoLiveCard;
