import { View } from 'react-native';
import {
  AppText,
  CornerBloom,
  EventlyIcon,
  PressableScale,
} from '../../../Components';
import { EVENT_COPY } from '../constants';
import { LINK_TINT } from '../design';
import { linkStyles as s, styles as screen } from '../styles';

const COPY = EVENT_COPY.links;

function LinkTile({
  icon,
  tint,
  title,
  count,
  sub,
  onPress,
  testID,
}: {
  icon: string;
  tint: { soft: string; ink: string; petal: string; stem: string };
  title: string;
  count?: string;
  sub: string;
  onPress: () => void;
  testID: string;
}) {
  return (
    <PressableScale
      style={[s.tile, { backgroundColor: tint.soft }]}
      containerStyle={s.wrap}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={[title, count].filter(Boolean).join(', ')}
      testID={testID}
    >
      <View style={s.bloom} pointerEvents="none">
        <CornerBloom size={84} flip petal={tint.petal} stem={tint.stem} />
      </View>
      <View style={s.topRow}>
        <View style={s.icon}>
          <EventlyIcon name={icon} size={22} color={tint.ink} />
        </View>
        {count ? (
          <View style={s.count}>
            <AppText variant="label" style={[s.countText, { color: tint.ink }]}>
              {count}
            </AppText>
          </View>
        ) : null}
      </View>
      <AppText variant="body" style={s.title} numberOfLines={1}>
        {title}
      </AppText>
      <AppText variant="caption" style={s.sub} numberOfLines={2}>
        {sub}
      </AppText>
      <View style={s.openRow}>
        <AppText variant="label" style={[s.openText, { color: tint.ink }]}>
          {COPY.open}
        </AppText>
        <EventlyIcon name="arrow-right" size={14} color={tint.ink} />
      </View>
    </PressableScale>
  );
}

/** The two pages built with the customer, as two tiles side by side. */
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
    <View style={screen.section}>
      <AppText variant="h3" style={screen.sectionTitle}>
        {COPY.title}
      </AppText>
      <View style={s.row}>
        <LinkTile
          icon="email-open-outline"
          tint={LINK_TINT.invitation}
          title={COPY.invitation}
          sub={COPY.invitationSub}
          onPress={onInvitation}
          testID="link-invitation"
        />
        <LinkTile
          icon="lightbulb-on-outline"
          tint={LINK_TINT.ideas}
          title={COPY.ideas}
          count={ideasLabel}
          sub={COPY.ideasSub}
          onPress={onIdeas}
          testID="link-ideas"
        />
      </View>
    </View>
  );
}

export default LinksRow;
