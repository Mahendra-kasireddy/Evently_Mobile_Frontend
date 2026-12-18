/** Sub-vendors on the organizer palette, plus chip and gauge tones. */
export { ORG_ACCENT, ORG_INK, ORG_ORB_COLORS } from '../Shared/palette';
/** The organizer app's white page (the customer side keeps its ivory). */
export { ORG_WHITE_PAPER as ORG_PAPER } from '../Shared/paper';
import type { OuiTone } from '../Shared/ui';
import type { ChipTone, PerformanceTone } from './types';

/** The performance bar: green when reliable, orange when patchy, red when low. */
export const PERFORMANCE_TONE: Record<PerformanceTone, string> = {
  good: '#1f9d6b',
  fair: '#e8633a',
  low: '#e0533d',
};

/** Chip tones in the organizer kit's names. */
export const CHIP_OUI: Record<ChipTone, OuiTone> = {
  green: 'green',
  amber: 'amber',
  grey: 'neutral',
};

/** Avatar colours, picked by the link id so a card keeps its colour. */
export const AVATAR_TINTS: string[] = [
  '#e8633a',
  '#2b6fd6',
  '#1f9d6b',
  '#e8a317',
  '#d6457a',
  '#6b7385',
];
