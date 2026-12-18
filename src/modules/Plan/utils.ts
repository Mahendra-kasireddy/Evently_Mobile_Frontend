import { absoluteFileUrl } from '../../services/urls';
import {
  CATEGORY_ICON_NAME,
  DEFAULT_OCCASION_ICON,
  OCCASION_ICON_NAME,
  REQUIRE_PLAN_CITY,
} from './constants';
import type { NormalizedApiError } from '../../services/errors';
import type {
  EventSpecs,
  PlanCategoryDTO,
  PlanDraft,
  PlanOccasionDTO,
  PlanStepDTO,
  PlanUpsertDTO,
} from './types';

export interface OccasionOption extends PlanOccasionDTO {
  icon: string;
  /** The admin's photo, absolute — '' to draw the icon. */
  photoUri: string;
}

export interface CategoryOption extends PlanCategoryDTO {
  iconName: string;
  /** The admin's photo, absolute — '' to draw the icon. */
  photoUri: string;
}

export function mapOccasions(dtos: PlanOccasionDTO[]): OccasionOption[] {
  return dtos.map(o => ({
    ...o,
    icon: OCCASION_ICON_NAME[o.id] ?? DEFAULT_OCCASION_ICON,
    photoUri: absoluteFileUrl(o.imageUrl),
  }));
}

export function mapCategories(dtos: PlanCategoryDTO[]): CategoryOption[] {
  return dtos.map(c => ({
    ...c,
    iconName: CATEGORY_ICON_NAME[c.icon] ?? 'checkbox-blank-circle-outline',
    photoUri: absoluteFileUrl(c.imageUrl),
  }));
}

const REVIEW_FALLBACK: PlanStepDTO = {
  id: 'review',
  label: 'Review',
  heading: 'Review & submit',
  subtitle:
    'Check everything looks right, then submit your plan and request a quote. You can go back and edit any step.',
};

/** Guarantees a Review step exists even if the CMS config predates it. */
export function ensureReviewStep(steps: PlanStepDTO[]): PlanStepDTO[] {
  return steps.some(s => s.id === 'review')
    ? steps
    : [...steps, REVIEW_FALLBACK];
}

export interface StepIndices {
  detailsIndex: number;
  categoriesIndex: number;
  organizersIndex: number;
  reviewIndex: number;
}

/**
 * Resolves step indices dynamically instead of hardcoding them (web hardcodes
 * `onEdit(1)`/`onEdit(2)` in ReviewStep.tsx, which silently breaks if the CMS
 * ever reorders steps — we avoid reproducing that).
 */
export function resolveStepIndices(steps: PlanStepDTO[]): StepIndices {
  const organizersIndex = steps.findIndex(s => s.id === 'organizers');
  const reviewIndex = steps.findIndex(s => s.id === 'review');
  const categoriesIndex = steps.findIndex(
    (s, i) => i !== 0 && i !== organizersIndex && i !== reviewIndex,
  );
  return { detailsIndex: 0, categoriesIndex, organizersIndex, reviewIndex };
}

/** Maps the client draft to the persistence payload — matches web's draftToUpsert exactly. */
export function draftToUpsert(draft: PlanDraft): PlanUpsertDTO {
  return {
    occasion: draft.occasionId,
    eventDate: draft.eventDate || undefined,
    city: draft.city,
    area: draft.area,
    guests: draft.guests,
    budget: draft.budget,
    ideas: draft.ideas,
    categories: draft.categories,
    specs: cleanSpecs(draft.specs),
  };
}

/** True once the user has entered anything worth persisting — gates autosave. */
export function isMeaningful(draft: PlanDraft): boolean {
  return Boolean(
    draft.city ||
      draft.area ||
      draft.guests ||
      draft.budget ||
      draft.ideas ||
      draft.categories.length ||
      hasSpecs(draft.specs),
  );
}

/** Per-step gate for advancing: returns a reason string when the step is incomplete. */
export function blockReasonFor(
  step: number,
  indices: StepIndices,
  draft: PlanDraft,
): string | undefined {
  if (step === indices.detailsIndex) {
    /* REQUIRE_PLAN_CITY is temporarily false — see the note on it in
       ./constants. The condition is left intact so restoring the requirement
       is one boolean, not a rewrite of this gate. */
    if (REQUIRE_PLAN_CITY && !draft.city.trim())
      return 'Add your event city to continue.';
    if (!draft.guests) return 'Choose a guest count to continue.';
  }
  if (step === indices.categoriesIndex && draft.categories.length === 0) {
    return 'Pick at least one service to continue.';
  }
  return undefined;
}

export function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatEventDate(iso: string): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function locationLabel(
  area: string,
  city: string,
  fallback: string,
): string {
  return [area, city].filter(Boolean).join(', ') || fallback;
}

/** Falls back to the raw id for custom, user-typed categories (which have no matching preset). */
export function categoryTitles(
  ids: string[],
  categories: PlanCategoryDTO[],
): string[] {
  return ids
    .map(id => categories.find(c => c.id === id)?.title ?? id)
    .filter(Boolean);
}

/** Parses a rating filter label like "4.5+" into a numeric threshold. Robust to any CMS-provided ratings list. */
export function ratingThreshold(label: string): number | undefined {
  const n = Number.parseFloat(label);
  return Number.isNaN(n) ? undefined : n;
}

/** Splits the budget banner into a bold lead sentence + rest, matching web's renderBanner(). */
export function splitBannerSentence(text: string): {
  bold: string;
  rest: string;
} {
  const idx = text.indexOf('. ');
  if (idx === -1) return { bold: '', rest: text };
  return { bold: text.slice(0, idx + 1), rest: text.slice(idx + 1) };
}

/** Pulls the real server detail out of a normalized API error, matching web's ReviewStep detailOf(). */
export function detailOf(err: NormalizedApiError | null): string {
  if (!err) return '';
  const parts: string[] = [];
  if (err.message) parts.push(err.message);
  if (err.status) parts.push(`(${err.status})`);
  return parts.join(' ');
}

export const EMPTY_SPECS: EventSpecs = {
  venue: '',
  venueName: '',
  setting: '',
  timeOfDay: '',
  style: '',
};

/** A saved or server value, or the empty set — older plans have none. */
export function specsFrom(
  value: Partial<EventSpecs> | null | undefined,
): EventSpecs {
  return {
    venue: value?.venue ?? '',
    venueName: value?.venueName ?? '',
    setting: value?.setting ?? '',
    timeOfDay: value?.timeOfDay ?? '',
    style: value?.style ?? '',
  };
}

/** What is sent: trimmed, and a venue name only with a booked venue. */
export function cleanSpecs(specs: EventSpecs): EventSpecs {
  return {
    ...specs,
    venueName: specs.venue === 'booked' ? specs.venueName.trim() : '',
    style: specs.style.trim(),
  };
}

export function hasSpecs(specs: EventSpecs): boolean {
  return Boolean(
    specs.venue || specs.setting || specs.timeOfDay || specs.style.trim(),
  );
}

/**
 * Home's quick answers as a wizard entry: the occasion label matched to its
 * id, "Area, City" split back into its two fields.
 */
export function entryFromHome(
  home: { occasion: string; when: string; where: string; guests: string; budget?: string },
  occasions: Array<{ id: string; label: string }>,
): {
  occasionId?: string;
  eventDate?: string;
  guests?: string;
  budget?: string;
  city?: string;
  area?: string;
} {
  const wanted = home.occasion.trim().toLowerCase();
  const match = occasions.find(
    o => o.label.trim().toLowerCase() === wanted || o.id.toLowerCase() === wanted,
  );
  const where = home.where.trim();
  const comma = where.lastIndexOf(',');
  const date = /^\d{4}-\d{2}-\d{2}/.test(home.when) ? home.when.slice(0, 10) : '';
  return {
    occasionId: match?.id,
    eventDate: date || undefined,
    guests: home.guests || undefined,
    budget: home.budget || undefined,
    city: (comma > -1 ? where.slice(comma + 1) : where).trim() || undefined,
    area: comma > -1 ? where.slice(0, comma).trim() : '',
  };
}
