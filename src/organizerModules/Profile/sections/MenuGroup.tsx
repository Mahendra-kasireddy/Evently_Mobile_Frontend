import { View } from 'react-native';
import { AppText } from '../../../Components';
import { OrgRow, OrgSectionHead, ui } from '../../Shared/ui';
import { ROW_TONE } from '../constants';
import { groupStyles as s } from '../styles';
import type { MenuGroupSpec, ProfileAction } from '../types';

/** One labelled group of rows, each with a round soft mark. */
export function MenuGroup({
  group,
  hintFor,
  onPress,
}: {
  group: MenuGroupSpec;
  /** A short note on a row, e.g. "Opening…" while it works. */
  hintFor: (action: ProfileAction) => string;
  onPress: (action: ProfileAction) => void;
}) {
  return (
    <View style={s.group}>
      <OrgSectionHead title={group.title} />
      <View style={ui.list}>
        {group.rows.map((row, index) => {
          const hint = hintFor(row.action);
          return (
            <OrgRow
              key={row.action}
              icon={row.icon}
              tone={ROW_TONE[row.action]}
              title={row.label}
              onPress={() => onPress(row.action)}
              last={index === group.rows.length - 1}
              accessibilityLabel={hint ? `${row.label}, ${hint}` : row.label}
              right={
                hint ? (
                  <AppText variant="caption" style={s.hint}>
                    {hint}
                  </AppText>
                ) : undefined
              }
            />
          );
        })}
      </View>
    </View>
  );
}

export default MenuGroup;
