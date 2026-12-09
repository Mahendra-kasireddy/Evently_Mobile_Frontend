import { StyleSheet } from 'react-native';
import { fontWeights, spacing, typography } from '../../theme';
import { ORG_INK, ORG_PAPER } from '../Events/design';

/** The selected tab's underline. */
export const TAB_BLUE = '#2f6fed';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ORG_PAPER.canvas },
  /* Two underlined tabs over one hairline running the full width. */
  tabs: {
    flexDirection: 'row',
    marginHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: ORG_PAPER.hairline,
  },
  tab: { flex: 1, alignItems: 'center', paddingTop: spacing.xs },
  tabText: {
    color: ORG_INK.inkSoft,
    ...typography.body,
    ...fontWeights.semibold,
    paddingBottom: spacing.s12,
  },
  tabTextOn: { color: ORG_INK.ink, ...fontWeights.bold },
  underline: {
    alignSelf: 'stretch',
    height: 3,
    marginBottom: -1,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    backgroundColor: 'transparent',
  },
  underlineOn: { backgroundColor: TAB_BLUE },
  pane: { flex: 1, paddingTop: spacing.s12 },
  hidden: { display: 'none' },
});
