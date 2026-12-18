import { Pressable, TextInput, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { FilterPills } from '../../Shared';
import { ENQUIRIES_COPY as COPY } from '../constants';
import { ORG_ACCENT, ORG_INK } from '../design';
import { toolbarStyles as s } from '../styles';
import type { EnquiryFilter, FilterChip } from '../types';

/** Search, the stage chips (the shared pill row), and the 24-hour tip. */
export function Toolbar({
  chips,
  filter,
  onFilter,
  query,
  onQuery,
  showNotice,
  hideSearch = false,
}: {
  chips: FilterChip[];
  filter: EnquiryFilter;
  onFilter: (filter: EnquiryFilter) => void;
  query: string;
  onQuery: (query: string) => void;
  showNotice: boolean;
  /** The search lives in a header above (the Events tab). */
  hideSearch?: boolean;
}) {
  return (
    <View style={s.wrap}>
      {hideSearch ? null : (
        <View style={s.search}>
          <EventlyIcon name="magnify" size={20} color={ORG_INK.inkFaint} />
          <TextInput
            style={s.input}
            value={query}
            onChangeText={onQuery}
            placeholder={COPY.searchPlaceholder}
            placeholderTextColor={ORG_INK.inkFaint}
            returnKeyType="search"
            autoCorrect={false}
            accessibilityLabel={COPY.searchPlaceholder}
          />
          {query ? (
            <Pressable
              onPress={() => onQuery('')}
              hitSlop={8}
              accessibilityLabel={COPY.clearSearch}
            >
              <EventlyIcon
                name="close-circle"
                size={18}
                color={ORG_INK.inkFaint}
              />
            </Pressable>
          ) : null}
        </View>
      )}

      {/* In the Events tab the header's filter sheet carries these. */}
      {hideSearch ? null : (
        <FilterPills
          items={chips.map(chip => ({ key: chip.key, label: chip.label }))}
          value={filter}
          onChange={onFilter}
          testIDPrefix="enquiries-filter"
        />
      )}

      {showNotice ? (
        <View style={s.notice}>
          <EventlyIcon
            name="lightning-bolt"
            size={16}
            color={ORG_ACCENT.saffron}
          />
          <AppText variant="caption" style={s.noticeText}>
            {COPY.slaNotice}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}

export default Toolbar;
