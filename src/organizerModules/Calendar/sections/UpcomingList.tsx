import { View } from 'react-native';
import { AppText } from '../../../Components';
import { OrgDateTile, OrgRow, OrgSectionHead, ui } from '../../Shared/ui';
import { CALENDAR_COPY as COPY } from '../constants';
import { upcomingStyles as s } from '../styles';
import type { UpcomingRow } from '../types';

/** The booked days still ahead in the month shown; a row opens that day. */
export function UpcomingList({
  rows,
  onPick,
}: {
  rows: UpcomingRow[];
  onPick: (iso: string) => void;
}) {
  return (
    <View style={s.wrap}>
      <OrgSectionHead title={COPY.upcomingTitle} />
      {rows.length === 0 ? (
        <AppText variant="bodySmall" style={s.empty}>
          {COPY.upcomingEmpty}
        </AppText>
      ) : (
        <View style={ui.list}>
          {rows.map((row, i) => (
            <OrgRow
              key={row.iso}
              mark={<OrgDateTile day={row.day} sub={row.weekday} />}
              title={row.title}
              meta={row.more || undefined}
              onPress={() => onPick(row.iso)}
              last={i === rows.length - 1}
              accessibilityLabel={`${row.weekday} ${row.day}, ${row.title}`}
            />
          ))}
        </View>
      )}
    </View>
  );
}

export default UpcomingList;
