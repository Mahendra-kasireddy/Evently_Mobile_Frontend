import { Pressable, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { EVENTS_COPY as COPY } from '../constants';
import { ORG_ACCENT } from '../design';
import { emptyStyles as s, styles as base } from '../styles';

export type EmptyKind = 'upcoming' | 'past' | 'noMatch';

/**
 * Nothing to show: no upcoming events (with the way to get the first
 * booking), no past ones, or nothing matching the search (with a way out).
 */
export function EmptyState({
  kind,
  query = '',
  onAction,
}: {
  kind: EmptyKind;
  query?: string;
  onAction: () => void;
}) {
  const look =
    kind === 'noMatch'
      ? {
          icon: 'magnify-close',
          title: COPY.noMatch.title,
          body: COPY.noMatch.body(query.trim()),
          action: COPY.noMatch.action,
        }
      : kind === 'upcoming'
      ? { icon: 'party-popper', ...COPY.emptyUpcoming }
      : { icon: 'history', ...COPY.emptyPast, action: '' };

  return (
    <View style={s.wrap}>
      <View style={s.icon}>
        <EventlyIcon name={look.icon} size={26} color={ORG_ACCENT.saffron} />
      </View>
      <AppText variant="h3" style={base.title}>
        {look.title}
      </AppText>
      <AppText variant="body" style={base.muted}>
        {look.body}
      </AppText>
      {look.action ? (
        <Pressable onPress={onAction} hitSlop={8} accessibilityRole="button">
          <AppText variant="bodySmall" style={s.link}>
            {look.action}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

export default EmptyState;
