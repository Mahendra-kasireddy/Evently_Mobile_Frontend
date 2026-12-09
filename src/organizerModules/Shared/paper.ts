/**
 * The organizer app's paper: a white page. (The customer side keeps its warm
 * ivory, HOME_PAPER.) On white, nothing can stand out by being white, so the
 * recessed things — chips, search, wells — are a light grey, and cards carry
 * a hairline border instead of leaning on a shadow.
 */
export const ORG_WHITE_PAPER = {
  /** The page. */
  canvas: '#ffffff',
  /** Cards. */
  card: '#ffffff',
  /** Recessed fills: chips, search fields, wells inside a card. */
  well: '#f3f3f6',
  /** Hairlines between and around things. */
  hairline: '#ebebef',
} as const;
