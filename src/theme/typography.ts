import type { TextStyle } from 'react-native';
import { fontFamilies, headingFamilies } from './fonts';

/**
 * Evently's type scale. Every piece of text in the app is one of these twelve.
 *
 * | variant     | size | line | weight | tracking |
 * |-------------|------|------|--------|----------|
 * | display     | 32   | 42   | 800 PJS | -0.5    |
 * | h1          | 28   | 36   | 700 PJS | -0.5    |
 * | h2          | 20   | 28   | 700 PJS | -0.25   |
 * | h3          | 17   | 24   | 700 PJS | 0       |
 * | bodyLarge   | 16   | 24   | 400    | 0        |
 * | body        | 14   | 21   | 400    | 0        |
 * | bodySmall   | 13   | 19   | 400    | 0        |
 * | button      | 16   | 22   | 500    | 0.2      |
 * | buttonSmall | 14   | 20   | 500    | 0.2      |
 * | label       | 12   | 16   | 500    | 0.5      |
 * | caption     | 12   | 16   | 400    | 0        |
 * | overline    | 11   | 16   | 600    | 1.0 (UPPERCASE) |
 *
 * Headings (display, h1–h3) — and so the big amounts and numbers set in
 * them — are Plus Jakarta Sans; everything else is Poppins. Line heights are ~1.5× the size: Poppins' ascenders and
 * descenders run taller than Inter's and clip on Android with tighter leading.
 *
 * Weight is carried by `fontFamily` (one Poppins face per weight), never by
 * `fontWeight` — see theme/fonts.ts.
 *
 * Where each one goes:
 *  - display: hero text, event banner title, amounts on checkout/success,
 *    dashboard numbers
 *  - h1: screen titles, Home greeting
 *  - h2: section headings, empty-state titles, profile name, totals
 *  - h3: card titles, navigation header titles, card prices, list names
 *  - bodyLarge: long descriptions, profile menu items
 *  - body: general text; bodySmall: secondary info inside cards
 *  - button / buttonSmall: primary buttons / small buttons and links
 *  - label: chips, tabs, badges, form labels; caption: dates, times, helpers,
 *    errors; overline: the small uppercase kicker above a heading
 */
export type TypographyVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'bodyLarge'
  | 'body'
  | 'bodySmall'
  | 'button'
  | 'buttonSmall'
  | 'label'
  | 'caption'
  | 'overline';

const style = (
  fontSize: number,
  lineHeight: number,
  fontFamily: string,
  letterSpacing: number,
): TextStyle => ({ fontSize, lineHeight, fontFamily, letterSpacing });

export const typography: Record<TypographyVariant, TextStyle> = {
  display: style(32, 42, headingFamilies.extrabold, -0.5),
  h1: style(28, 36, headingFamilies.bold, -0.5),
  h2: style(20, 28, headingFamilies.bold, -0.25),
  h3: style(17, 24, headingFamilies.bold, 0),
  bodyLarge: style(16, 24, fontFamilies.regular, 0),
  body: style(14, 21, fontFamilies.regular, 0),
  bodySmall: style(13, 19, fontFamilies.regular, 0),
  button: style(16, 22, fontFamilies.medium, 0.2),
  buttonSmall: style(14, 20, fontFamilies.medium, 0.2),
  label: style(12, 16, fontFamilies.medium, 0.5),
  caption: style(12, 16, fontFamilies.regular, 0),
  overline: {
    ...style(11, 16, fontFamilies.semibold, 1),
    textTransform: 'uppercase',
  },
};

/** The numeric weight each variant is drawn at — for tests and docs. */
export const typographyWeights: Record<
  TypographyVariant,
  TextStyle['fontWeight']
> = {
  display: '800',
  h1: '700',
  h2: '700',
  h3: '700',
  bodyLarge: '400',
  body: '400',
  bodySmall: '400',
  button: '500',
  buttonSmall: '500',
  label: '500',
  caption: '400',
  overline: '600',
};

/**
 * The same steps for a TextInput. A `lineHeight` on a single-line input
 * shifts the caret and the text off centre on Android, so inputs take the
 * size, face and tracking of a variant and let the field set its own leading.
 */
const withoutLeading = ({ lineHeight: _lh, ...rest }: TextStyle): TextStyle =>
  rest;
export const inputTypography = {
  bodySmall: withoutLeading(typography.bodySmall),
  body: withoutLeading(typography.body),
  bodyLarge: withoutLeading(typography.bodyLarge),
} as const;

/**
 * Bottom tab bar labels: 11 / 500. The navigator draws these itself (no
 * AppText), so it gets its own token rather than a thirteenth variant.
 */
export const tabBarLabel: TextStyle = {
  fontSize: 11,
  lineHeight: 16,
  fontFamily: fontFamilies.medium,
  letterSpacing: 0,
};

/** No text in the app is set smaller than this. */
export const MIN_FONT_SIZE = 11;

/** Text grows with the system font size, but never past 1.5×. */
export const MAX_FONT_SIZE_MULTIPLIER = 1.5;

/** The variants set in the heading family. */
export const HEADING_VARIANTS: ReadonlySet<TypographyVariant> = new Set([
  'display',
  'h1',
  'h2',
  'h3',
]);

/**
 * The two section-header roles, from the design reference: the section's
 * title ("Products for Now" — 20, Bold Italic) and its link on the right
 * ("See all" — 13, Bold Italic, in the accent colour). Every list section in
 * the app uses this pair so the headers line up screen to screen.
 */
export const sectionTitle: TextStyle = {
  fontSize: 20,
  lineHeight: 26,
  fontFamily: headingFamilies.boldItalic,
  letterSpacing: 0,
};

export const sectionLink: TextStyle = {
  fontSize: 13,
  lineHeight: 18,
  fontFamily: headingFamilies.boldItalic,
  letterSpacing: 0,
};

/**
 * Small tags and badges (a price, a status, a count): 26 high, 6 radius,
 * 1px edge — from the reference's price chip.
 */
export const TAG = { height: 26, radius: 6, border: 1, padX: 8 } as const;
