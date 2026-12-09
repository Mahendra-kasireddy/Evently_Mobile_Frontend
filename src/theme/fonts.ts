import { Platform, type TextStyle } from 'react-native';

/**
 * Poppins, bundled with the app — the typeface Evently's UI uses.
 *
 * Four faces, one per weight the design system allows (400 / 500 / 600 / 700).
 * Android ignores `fontWeight` on a custom family and quietly renders Regular,
 * so every weight is its own face and is always selected by name.
 *
 * Android resolves a family by the asset's file name, iOS by the face's
 * PostScript name; for Poppins the two are the same (`Poppins-SemiBold`).
 * Inter is still bundled but no longer used by the scale.
 */
const face = (ios: string, android: string): string =>
  Platform.select({ ios, android, default: android }) as string;

export const fontFamilies = {
  regular: face('Poppins-Regular', 'Poppins-Regular'),
  medium: face('Poppins-Medium', 'Poppins-Medium'),
  semibold: face('Poppins-SemiBold', 'Poppins-SemiBold'),
  bold: face('Poppins-Bold', 'Poppins-Bold'),
} as const;

export type FontWeightName = keyof typeof fontFamilies;

/**
 * Headings and big numbers: Plus Jakarta Sans — a free (OFL) stand-in for
 * Articulat CF, with the same clean, slightly wide geometry. Body copy stays
 * Poppins. Three faces are bundled; a lighter heading rounds up to SemiBold.
 * Android names a face by file (`PlusJakartaSans_700Bold`), iOS by PostScript
 * name (`PlusJakartaSans-Bold`).
 */
export const headingFamilies = {
  semibold: face('PlusJakartaSans-SemiBold', 'PlusJakartaSans_600SemiBold'),
  bold: face('PlusJakartaSans-Bold', 'PlusJakartaSans_700Bold'),
  extrabold: face('PlusJakartaSans-ExtraBold', 'PlusJakartaSans_800ExtraBold'),
  /** Section titles and their "See all" links. */
  boldItalic: face(
    'PlusJakartaSans-BoldItalic',
    'PlusJakartaSans_700Bold_Italic',
  ),
} as const;

/**
 * Weight-only overrides, for the rare line that must be heavier than its
 * variant (a name inside a sentence, a notification title set in `body`).
 * Spread one after a variant: `{ ...typography.body, ...fontWeights.semibold }`.
 */
export const fontWeights: Record<FontWeightName, TextStyle> = {
  regular: { fontFamily: fontFamilies.regular },
  medium: { fontFamily: fontFamilies.medium },
  semibold: { fontFamily: fontFamilies.semibold },
  bold: { fontFamily: fontFamilies.bold },
};

/**
 * The Poppins face for a numeric weight. Only four are bundled, so anything
 * else rounds to the nearest: lighter than 400 → Regular, heavier than 700 →
 * Bold. A missing face on Android falls back to Roboto, which is far more
 * visible than a weight being a step off.
 */
export function fontFor(weight: TextStyle['fontWeight']): string {
  switch (weight) {
    case '500':
    case 500:
      return fontFamilies.medium;
    case '600':
    case 600:
      return fontFamilies.semibold;
    case '700':
    case 700:
    case '800':
    case 800:
    case '900':
    case 900:
    case 'bold':
      return fontFamilies.bold;
    default:
      return fontFamilies.regular;
  }
}

/**
 * Weight-only overrides for heading text — the heading-family twin of
 * `fontWeights`: `{ ...typography.h3, ...headingWeights.bold }`.
 */
export const headingWeights: Record<FontWeightName, TextStyle> = {
  regular: { fontFamily: headingFamilies.semibold },
  medium: { fontFamily: headingFamilies.semibold },
  semibold: { fontFamily: headingFamilies.semibold },
  bold: { fontFamily: headingFamilies.bold },
};

const HEADING_FOR_BODY: Record<string, string> = {
  [fontFamilies.regular]: headingFamilies.semibold,
  [fontFamilies.medium]: headingFamilies.semibold,
  [fontFamilies.semibold]: headingFamilies.semibold,
  [fontFamilies.bold]: headingFamilies.bold,
  'Poppins-ExtraBold': headingFamilies.extrabold,
};

/**
 * The heading face for a body face, so a heading made heavier with a body
 * weight (`...fontWeights.bold`) stays in the heading family. Any other
 * family (a serif on an invitation, say) is left alone: undefined.
 */
export function toHeadingFace(family: string | undefined): string | undefined {
  return family ? HEADING_FOR_BODY[family] : undefined;
}
