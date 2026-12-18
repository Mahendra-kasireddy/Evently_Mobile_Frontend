import { colors } from '../../theme';
import type {
  CategoryIcon,
  NextIcon,
  OrgTier,
  RecommendationSort,
  TrustIcon,
} from './types';
import type { OccasionArtKey } from '../../Components';

export const PLAN_SCREEN_ENDPOINT = '/plan/getPlanScreen';
export const PLAN_ORGANIZERS_ENDPOINT = '/plan/getOrganizers';
export const MY_DRAFT_ENDPOINT = '/plan/getMyDraft';
export const SAVE_DRAFT_ENDPOINT = '/plan/saveDraft';
/** PATCH /quote/updateRequest/:id — revising a brief already sent. */
export const UPDATE_REQUEST_ENDPOINT = '/quote/updateRequest';
export const CREATE_PLAN_ENDPOINT = '/plan/createPlan';
export const REQUEST_QUOTE_FROM_ORGANIZER_ENDPOINT =
  '/quote/requestQuoteFromOrganizer';

/** Matches web's usePlan.ts debounce window exactly. */
export const AUTOSAVE_DEBOUNCE_MS = 800;

/**
 * TEMPORARY — set back to `true` to restore the city requirement.
 *
 * Whether the details step refuses to advance without a city. This is the only
 * place in plan creation where location gates anything: `area` is optional free
 * text, and both fields are already `@IsOptional()` on the server's
 * UpsertPlanDto, so the rest of the flow tolerates their absence without
 * further change. A plan saved while this is false carries an empty `city`, and
 * the organizer lookup it feeds maps an empty city to `undefined` — no filter,
 * rather than no matches.
 *
 * It exists so the remainder of plan creation can be walked end to end while
 * the address flow the city will eventually come from is still being built.
 * Flipping it back restores the gate with no other edit, which is the point of
 * a flag rather than a deletion — see `blockReasonFor` in ./utils.
 */
export const REQUIRE_PLAN_CITY = false;

// Web's actual brand palette (evently-FrontEnd/src/index.css :root) — the
// whole web app's identity (navy/orange/cream), not the mobile app's generic
// indigo theme. Home's Hero/Categories/HowItWorks already port these same
// values for literal web-design ports; Plan Event is one too, so it follows
// suit. Scoped to this module only — the rest of the app keeps its indigo
// theme untouched.
export const PLAN_BG = '#ffffff'; // the page
/** Recessed fills (nav and close buttons, tags, chips) — grey, so they show on white. */
export const PLAN_WELL = '#f3f3f6';
export const PLAN_NAVY = '#1a2e5a'; // --color-navy / --color-text
export const PLAN_NAVY_DEEP = '#0e1a33'; // --color-navy-deep
export const PLAN_ACCENT = '#e8633a'; // --color-primary
export const PLAN_ACCENT_SOFT = '#fdeee7'; // --color-primary-soft
export const PLAN_ACCENT_WARM = '#ff8b5e'; // --color-accent-warm
export const PLAN_GREEN = '#1d9e75'; // --color-green
export const PLAN_GREEN_SOFT = '#e7f4ee'; // --color-green-soft
export const PLAN_BORDER = '#ebebeb'; // --color-border
export const PLAN_TEXT_MUTED = '#5b6675'; // --color-text-muted

// Web's SummarySidebar.module.css .quoteBox background — a neutral navy-tinted
// chip, distinct from the green budget banner. Scoped to this module only.
export const PLAN_QUOTE_BG = '#eef1f7';

// MaterialCommunityIcons glyph names, keyed by occasion id — same mapping
// Home/constants.ts already ported from the web's OccasionPicker icon set.
export const OCCASION_ICON_NAME: Record<string, string> = {
  wedding: 'ring',
  birthday: 'gift-outline',
  housewarming: 'home-outline',
  naming: 'creation',
  anniversary: 'star-outline',
  corporate: 'briefcase-outline',
};
export const DEFAULT_OCCASION_ICON = 'heart-outline';

/** Soft circle behind each occasion's icon in the picker, and its glyph colour. */
export const OCCASION_TINT: Record<string, { bg: string; fg: string }> = {
  wedding: { bg: '#fde6de', fg: '#e8633a' },
  birthday: { bg: '#ece9fb', fg: '#6c5ce7' },
  housewarming: { bg: '#e3f4ec', fg: '#1d9e75' },
  naming: { bg: '#efe7fb', fg: '#8b5cf6' },
  anniversary: { bg: '#fff1e0', fg: '#e8a33a' },
  corporate: { bg: '#e6effb', fg: '#3b6fd8' },
};
export const DEFAULT_OCCASION_TINT = { bg: '#fde6de', fg: '#e8633a' };

// Ported verbatim from web's plan/constants.ts ART_GRADIENT (165deg linear
// gradients) — scoped to this module only, matches Home's CATEGORY_GRADIENT.
export const OCCASION_GRADIENT: Record<OccasionArtKey, [string, string]> = {
  wedding: ['#243a6b', '#0e1a33'],
  birthday: ['#5a2a30', '#2a1216'],
  housewarming: ['#16403a', '#08201c'],
  naming: ['#3a2a5e', '#181233'],
  anniversary: ['#5a3c1c', '#2e2010'],
  corporate: ['#243a6b', '#0e1a33'],
};

export const CATEGORY_ICON_NAME: Record<CategoryIcon, string> = {
  food: 'food',
  water: 'water',
  decor: 'flower',
  photo: 'camera',
  music: 'music-note',
  priest: 'fire',
  mehendi: 'hand-front-right',
  transport: 'truck',
};

// A distinct icon color per category, so the grid reads as a set of varied
// services instead of one color repeated eight times.
export const CATEGORY_ICON_COLOR: Record<CategoryIcon, string> = {
  food: '#f07a4a',
  water: '#3b82f6',
  decor: '#22a06b',
  photo: '#7c5cdb',
  music: '#ec5a8c',
  priest: '#e8a33a',
  mehendi: '#b4643c',
  transport: '#14a3a3',
};

// The soft blush behind the Categories step's checklist banner.
export const PLAN_CHECKLIST_BG = '#fdf0ea';

export const TRUST_ICON_NAME: Record<TrustIcon, string> = {
  zap: 'lightning-bolt-outline',
  shield: 'shield-check-outline',
  calendar: 'calendar-check-outline',
};

export const NEXT_ICON_NAME: Record<NextIcon, string> = {
  file: 'file-document-outline',
  chart: 'chart-bar',
  heart: 'heart-outline',
};

// No bronze token exists in the app theme (only tierGold/tierSilver/tierPlatinum) —
// chosen to read as a copper/bronze badge alongside the existing three.
const TIER_BRONZE_COLOR = '#B08D57';

export const TIER_COLOR: Record<OrgTier, string> = {
  Bronze: TIER_BRONZE_COLOR,
  Silver: colors.tierSilver,
  Gold: colors.tierGold,
  Platinum: colors.tierPlatinum,
};

// These map 1:1 to the backend's RECOMMENDATION_SORTS enum (getOrganizers'
// `sort` query param) — a fixed part of the API contract, not tenant-editable
// business data. The CMS's `filters.sorts` field is NOT a usable dynamic
// source for this: per the real seed data it holds mismatched display
// strings — `['Sort: Rating', 'Price', 'Most events', '4.5+ ★']` — that don't
// map to the enum and even mix in a rating-filter value. Web's
// FindOrganizers.tsx hardcodes this identical list for the same reason.
export const SORT_OPTIONS: Array<{ label: string; value: RecommendationSort }> =
  [
    { label: 'Best match', value: 'best' },
    { label: 'Highest rating', value: 'rating' },
    { label: 'Lowest price', value: 'price' },
    { label: 'Most events', value: 'events' },
    { label: 'Fastest response', value: 'response' },
    { label: 'Nearest', value: 'nearest' },
  ];

/**
 * How many organizers one brief may be sent to.
 *
 * Matches the server's own cap (RequestQuoteFromOrganizerDto). Every recipient
 * is a person who is notified and expected to price the job, so this is a
 * limit on how much of the supply side one customer can occupy — not a
 * screen-space decision.
 */
export const MAX_ORGANIZERS = 6;

/**
 * How many organizers the shortlist starts with when the customer reaches
 * "Find organizers" with none chosen: the best few matches, ticked, so one
 * tap sends a brief that can be compared — and every tick can be undone.
 */
export const DEFAULT_SHORTLIST = 3;

/** The words for each event specific, on the form, the review and the organizer's card. */
export const SPEC_LABELS = {
  venue: {
    booked: 'Venue booked',
    need: 'Need a venue',
    home: 'At home',
    unsure: 'Not sure yet',
  },
  setting: { indoor: 'Indoor', outdoor: 'Outdoor', both: 'Indoor & outdoor' },
  timeOfDay: {
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
    night: 'Night',
    full_day: 'Full day',
  },
} as const;

/** One-tap styles; the customer can also type their own. */
export const STYLE_SUGGESTIONS = [
  'Traditional',
  'Modern',
  'Minimal',
  'Royal',
  'Boho',
  'Theme party',
];
