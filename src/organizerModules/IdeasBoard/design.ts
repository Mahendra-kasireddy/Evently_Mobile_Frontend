/**
 * The organizer's board wears the customer board's look (Workspace
 * boardStyles) so both sides feel like one app; the organizer palette is used
 * for loading, sheets and the "do this" accent.
 */
export { ORG_ACCENT, ORG_INK, ORG_ORB_COLORS } from '../Shared/palette';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';
export {
  IDEA_TYPE_META,
  WORKSPACE_ACCENT as BOARD_ACCENT,
  WORKSPACE_ACCENT_SOFT as BOARD_ACCENT_SOFT,
  WORKSPACE_GREEN as BOARD_GREEN,
  WORKSPACE_GREEN_SOFT as BOARD_GREEN_SOFT,
  WORKSPACE_NAVY as BOARD_NAVY,
} from '../../modules/Workspace/constants';

import { OUI } from '../Shared/ui';

/** The customer board's violet, on the organizer side the one orange. */
export const BOARD_VIOLET = OUI.accent;
export const BOARD_VIOLET_SOFT = OUI.accentSoft;

export const DANGER = '#e0533d';
export const DANGER_SOFT = '#fdecea';
export const OK_INK = '#1f9d6b';
export const OVERLAY = 'rgba(28,19,38,0.45)';
export const VIEWER_BG = '#000000';
export const WHITE = '#ffffff';
