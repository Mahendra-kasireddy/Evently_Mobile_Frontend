import { StyleSheet } from 'react-native';
import { boardStyles as customerBoard } from '../../modules/Workspace/styles';
import { typography } from '../../theme';
import { OUI } from '../Shared/ui';

/**
 * The customer board's styles, on the organizer palette: no violet, chips
 * that show the chosen one by an orange border only, hairline cards without
 * shadows. Everything not listed here stays the customer's, so both sides of
 * the thread still read as one board.
 */
const overrides = StyleSheet.create({
  statShared: { backgroundColor: OUI.accentSoft },
  statValueShared: { color: OUI.accent },
  statPlanned: { backgroundColor: OUI.greenSoft },
  statValuePlanned: { color: OUI.green },
  statAwaiting: { backgroundColor: OUI.amberSoft },
  statValueAwaiting: { color: '#b7790a' },
  statValue: { ...typography.h3, fontWeight: '700' },
  filter: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: OUI.hairline,
    backgroundColor: OUI.page,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginRight: 8,
  },
  filterOn: { backgroundColor: OUI.page, borderColor: OUI.accent },
  filterText: { color: OUI.muted, ...typography.label, fontWeight: '600' },
  filterTextOn: { color: OUI.accent },
  visionChip: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: OUI.well,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    ...customerBoard.card,
    borderColor: OUI.hairline,
    shadowOpacity: 0,
    elevation: 0,
  },
  composer: {
    ...customerBoard.composer,
    borderColor: OUI.hairline,
    shadowOpacity: 0,
    elevation: 0,
  },
});

export const orgBoard = { ...customerBoard, ...overrides };
