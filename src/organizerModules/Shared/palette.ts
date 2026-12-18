/**
 * The organizer side's palette, with the same keys the screens already use —
 * but set to the customer app's colours: navy ink, one orange (#e8633a) for
 * every action, status colours only for status. The action "gradient" is a
 * single flat orange, so every former gradient button and badge now reads as
 * the customer app's solid orange.
 *
 * Every organizer `design.ts` re-exports from here; change a colour here and
 * the whole organizer side follows.
 */
import { OUI } from './ui/tokens';

export const ORG_ACCENT = {
  /** Was a yellow-orange; now the one action orange. */
  marigold: OUI.accent,
  saffron: OUI.accent,
  sindoor: OUI.red,
  rose: '#d6457a',
  jade: OUI.green,
  lapis: OUI.blue,
  marigoldSoft: OUI.accentSoft,
  roseSoft: '#fdeef3',
  jadeSoft: OUI.greenSoft,
} as const;

/** Flat: the app has no gradient buttons. */
export const ORG_ACTION_GRADIENT: [string, string] = [OUI.accent, OUI.accent];

export const ORG_INK = {
  night: OUI.ink,
  ink: OUI.ink,
  inkSoft: OUI.muted,
  inkFaint: OUI.faint,
} as const;

/** The loading orbs: orange, blue and green. */
export const ORG_ORB_COLORS: [string, string, string] = [
  OUI.accent,
  OUI.blue,
  OUI.green,
];
