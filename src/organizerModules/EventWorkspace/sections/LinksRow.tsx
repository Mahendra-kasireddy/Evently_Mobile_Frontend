import { Pressable, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { OUI, OrgSectionHead } from '../../Shared/ui';
import { EVENT_COPY } from '../constants';
import { linkStyles as s } from '../styles';

const COPY = EVENT_COPY.links;

function LinkRow({
  icon,
  tint,
  title,
  state,
  sub,
  onPress,
  testID,
}: {
  icon: string;
  tint: { ink: string; soft: string };
  title: string;
  state?: string;
  sub: string;
  onPress: () => void;
  testID: string;
}) {
  return (
    <Pressable
      style={({ pressed }) => [s.row, pressed && s.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={[title, state, sub].filter(Boolean).join(', ')}
      testID={testID}
    >
      <View style={[s.thumb, { backgroundColor: tint.soft }]}>
        <EventlyIcon name={icon} size={26} color={tint.ink} />
      </View>
      <View style={s.text}>
        <AppText variant="body" style={s.title}>
          {title}
        </AppText>
        {state ? (
          <AppText variant="caption" style={[s.state, { color: tint.ink }]}>
            {state}
          </AppText>
        ) : null}
        <AppText variant="caption" style={s.sub} numberOfLines={2}>
          {sub}
        </AppText>
      </View>
      <EventlyIcon name="chevron-right" size={22} color={OUI.muted} />
    </Pressable>
  );
}

/** The two pages built with the customer, one tappable row each. */
export function LinksRow({
  ideasLabel,
  onInvitation,
  onIdeas,
}: {
  ideasLabel: string;
  onInvitation: () => void;
  onIdeas: () => void;
}) {
  return (
    <View style={s.section}>
      <OrgSectionHead title={COPY.title} />
      <LinkRow
        icon="email-heart-outline"
        tint={{ ink: OUI.accent, soft: OUI.accentSoft }}
        title={COPY.invitation}
        sub={COPY.invitationSub}
        onPress={onInvitation}
        testID="link-invitation"
      />
      <LinkRow
        icon="lightbulb-on-outline"
        tint={{ ink: OUI.blue, soft: OUI.blueSoft }}
        title={COPY.ideas}
        state={ideasLabel}
        sub={COPY.ideasSub}
        onPress={onIdeas}
        testID="link-ideas"
      />
    </View>
  );
}

export default LinksRow;
