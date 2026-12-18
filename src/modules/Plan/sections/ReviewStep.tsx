import { TouchableOpacity, View } from 'react-native';
import { EventlyButton, EventlyIcon, AppText } from '../../../Components';
import {
  NEXT_ICON_NAME,
  PLAN_ACCENT,
  PLAN_BORDER,
  PLAN_GREEN,
  PLAN_NAVY,
  PLAN_TEXT_MUTED,
  TIER_COLOR,
} from '../constants';
import { reviewStyles } from '../styles';
import { colors } from '../../../theme';
import { SPEC_LABELS } from '../constants';
import type { EventSpecs } from '../types';
import {
  categoryTitles,
  cleanSpecs,
  formatEventDate,
  locationLabel,
} from '../utils';

/** The event specifics the customer gave, one review row each; skipped ones are left out. */
function specsItems(
  specs: EventSpecs,
): Array<{ label: string; value: string; muted: boolean; full?: boolean }> {
  const c = cleanSpecs(specs);
  const rows: Array<{
    label: string;
    value: string;
    muted: boolean;
    full?: boolean;
  }> = [];
  if (c.venue)
    rows.push({
      label: 'Venue',
      value: [SPEC_LABELS.venue[c.venue], c.venueName]
        .filter(Boolean)
        .join(' · '),
      muted: false,
      full: c.venue === 'booked' && c.venueName !== '',
    });
  if (c.setting)
    rows.push({
      label: 'Setting',
      value: SPEC_LABELS.setting[c.setting],
      muted: false,
    });
  if (c.timeOfDay)
    rows.push({
      label: 'Time of day',
      value: SPEC_LABELS.timeOfDay[c.timeOfDay],
      muted: false,
    });
  if (c.style) rows.push({ label: 'Style', value: c.style, muted: false });
  return rows;
}
import type { CategoryOption } from '../utils';
import type {
  PlanDraft,
  PlanOrganizerDTO,
  QuoteNoteDTO,
  SubmitPhase,
  WhatNextItemDTO,
} from '../types';

interface ReviewStepProps {
  draft: PlanDraft;
  occasionLabel: string;
  categories: CategoryOption[];
  recommendedOrganizer: PlanOrganizerDTO | null;
  /** Everyone the brief will go to, in the order the customer ticked them. */
  selectedOrganizers: PlanOrganizerDTO[];
  submitPhase: SubmitPhase;
  submitError: string | null;
  planSaved: boolean;
  canSubmitPlan: boolean;
  /** Revising a brief already sent, rather than sending a new one. */
  isEditing?: boolean;
  footnote: string;
  whatNext: WhatNextItemDTO[];
  quoteNote: QuoteNoteDTO;
  onEditDetails: () => void;
  onEditCategories: () => void;
  onEditOrganizer: () => void;
  onSubmit: () => void;
}

function SectionHead({
  title,
  actionLabel,
  onPress,
}: {
  title: string;
  actionLabel: string;
  onPress: () => void;
}) {
  return (
    <View style={reviewStyles.panelHead}>
      <AppText variant="body" weight="medium" style={reviewStyles.panelTitle}>
        {title}
      </AppText>
      <TouchableOpacity style={reviewStyles.editButton} onPress={onPress}>
        <EventlyIcon name="pencil-outline" size={13} color={PLAN_ACCENT} />
        <AppText variant="caption" style={reviewStyles.editText}>
          {actionLabel}
        </AppText>
      </TouchableOpacity>
    </View>
  );
}

function OrganizerRow({
  organizer,
  tagLabel,
}: {
  organizer: PlanOrganizerDTO;
  tagLabel: string;
}) {
  return (
    <View style={reviewStyles.orgRow}>
      <View
        style={[
          reviewStyles.orgAvatar,
          { backgroundColor: organizer.avatarColor },
        ]}
      >
        <AppText variant="caption" style={reviewStyles.orgAvatarText}>
          {organizer.initials}
        </AppText>
      </View>
      <View style={reviewStyles.orgMeta}>
        <AppText variant="body" weight="medium" style={reviewStyles.orgName}>
          {organizer.name}
        </AppText>
        <View style={reviewStyles.orgSub}>
          <EventlyIcon name="star" size={12} color={colors.accent} />
          <AppText variant="caption" style={reviewStyles.orgSubText}>
            {organizer.rating} · {organizer.tier} · {organizer.location}
          </AppText>
        </View>
      </View>
      <AppText
        variant="caption"
        style={[reviewStyles.orgTag, { color: TIER_COLOR[organizer.tier] }]}
      >
        {tagLabel}
      </AppText>
    </View>
  );
}

export function ReviewStep({
  draft,
  occasionLabel,
  categories,
  recommendedOrganizer,
  selectedOrganizers,
  submitPhase,
  submitError,
  planSaved,
  canSubmitPlan,
  isEditing = false,
  footnote,
  whatNext,
  quoteNote,
  onEditDetails,
  onEditCategories,
  onEditOrganizer,
  onSubmit,
}: ReviewStepProps) {
  const dateLabel = draft.eventDate
    ? formatEventDate(draft.eventDate)
    : 'Not set';
  const location = locationLabel(draft.area, draft.city, 'Not set');
  const catTitles = categoryTitles(draft.categories, categories);

  const detailItems: Array<{
    label: string;
    value: string;
    muted: boolean;
    full?: boolean;
  }> = [
    { label: 'Occasion', value: occasionLabel, muted: false },
    { label: 'Event date', value: dateLabel, muted: !draft.eventDate },
    {
      label: 'City & area',
      value: location,
      muted: !draft.city && !draft.area,
    },
    {
      label: 'Guest count',
      value: draft.guests ? `${draft.guests} guests` : 'Not set',
      muted: !draft.guests,
    },
    {
      label: 'Budget',
      value: draft.budget || 'Not specified',
      muted: !draft.budget,
    },
    ...specsItems(draft.specs),
    {
      label: 'Special requests',
      value: draft.ideas || 'None added',
      muted: !draft.ideas,
      full: true,
    },
  ];

  const submitLabel = isEditing
    ? submitPhase === 'idle'
      ? 'Update brief'
      : 'Updating brief…'
    : submitPhase === 'saving'
    ? 'Saving your plan…'
    : submitPhase === 'quoting'
    ? 'Requesting quote…'
    : planSaved
    ? 'Retry quote request'
    : 'Submit plan & request quote';

  /*
   * The top match is offered only when the customer has not already picked it.
   * Showing it under a shortlist that contains it reads as a second, different
   * organizer with the same name.
   */
  const showRecommended =
    recommendedOrganizer &&
    !selectedOrganizers.some(o => o.id === recommendedOrganizer.id);

  /** "Mahendra Events", "Mahendra Events and Sruthi", "… and 3 others". */
  const organizerNames = (() => {
    const names = selectedOrganizers.map(o => o.name);
    if (names.length === 0) return 'your organizer';
    if (names.length === 1) return names[0];
    if (names.length === 2) return `${names[0]} and ${names[1]}`;
    return `${names[0]} and ${names.length - 1} others`;
  })();

  return (
    <View style={reviewStyles.section}>
      <View style={reviewStyles.summaryCard}>
        <View
          style={[reviewStyles.sectionBlock, reviewStyles.sectionBlockFirst]}
        >
          <SectionHead
            title="Event details"
            actionLabel="Edit"
            onPress={onEditDetails}
          />
          <View style={reviewStyles.detailGrid}>
            {detailItems.map(item => (
              <View
                key={item.label}
                style={
                  item.full
                    ? reviewStyles.detailItemFull
                    : reviewStyles.detailItem
                }
              >
                <AppText variant="caption" style={reviewStyles.rowLabel}>
                  {item.label}
                </AppText>
                <AppText
                  variant="body"
                  weight="medium"
                  style={
                    item.muted
                      ? reviewStyles.rowValueMuted
                      : reviewStyles.rowValue
                  }
                >
                  {item.value}
                </AppText>
              </View>
            ))}
          </View>
        </View>

        <View style={reviewStyles.sectionDivider} />

        <View style={reviewStyles.sectionBlock}>
          <SectionHead
            title="Selected categories"
            actionLabel="Edit"
            onPress={onEditCategories}
          />
          {catTitles.length > 0 ? (
            <View style={reviewStyles.chipRow}>
              {catTitles.map(title => (
                <View key={title} style={reviewStyles.chip}>
                  <EventlyIcon
                    name="format-list-checks"
                    size={12}
                    color={PLAN_NAVY}
                  />
                  <AppText variant="caption" style={reviewStyles.chipText}>
                    {title}
                  </AppText>
                </View>
              ))}
            </View>
          ) : (
            <AppText variant="body" style={reviewStyles.emptyText}>
              No categories selected yet.
            </AppText>
          )}
        </View>

        <View style={reviewStyles.sectionDivider} />

        <View style={reviewStyles.sectionBlock}>
          <SectionHead
            title={selectedOrganizers.length > 1 ? 'Organizers' : 'Organizer'}
            actionLabel="Change"
            onPress={onEditOrganizer}
          />
          {selectedOrganizers.length > 0 ? (
            selectedOrganizers.map(organizer => (
              <OrganizerRow
                key={organizer.id}
                organizer={organizer}
                tagLabel="On your brief"
              />
            ))
          ) : (
            <AppText variant="body" style={reviewStyles.emptyText}>
              No organizer selected — go back and pick at least one.
            </AppText>
          )}
          {showRecommended && recommendedOrganizer ? (
            <OrganizerRow
              organizer={recommendedOrganizer}
              tagLabel="Top match"
            />
          ) : null}
        </View>
      </View>

      {whatNext.length > 0 ? (
        <View style={reviewStyles.nextPanel}>
          <AppText
            variant="body"
            weight="medium"
            style={reviewStyles.nextPanelTitle}
          >
            What happens next
          </AppText>
          {whatNext.map(item => (
            <View key={item.title} style={reviewStyles.nextRow}>
              <View style={reviewStyles.nextIcon}>
                <EventlyIcon
                  name={NEXT_ICON_NAME[item.icon] ?? 'information-outline'}
                  size={14}
                  color={PLAN_ACCENT}
                />
              </View>
              <View style={reviewStyles.nextTextCol}>
                <AppText
                  variant="body"
                  weight="medium"
                  style={reviewStyles.nextTitle}
                >
                  {item.title}
                </AppText>
                <AppText variant="caption" style={reviewStyles.nextDesc}>
                  {item.desc}
                </AppText>
              </View>
            </View>
          ))}
          {quoteNote.title || quoteNote.text ? (
            <View style={reviewStyles.quoteBox}>
              <EventlyIcon
                name="file-document-outline"
                size={16}
                color={PLAN_NAVY}
              />
              <View style={reviewStyles.quoteTextCol}>
                <AppText
                  variant="body"
                  weight="medium"
                  style={reviewStyles.quoteTitle}
                >
                  {quoteNote.title}
                </AppText>
                <AppText variant="caption" style={reviewStyles.quoteText}>
                  {quoteNote.text}
                </AppText>
              </View>
            </View>
          ) : null}
        </View>
      ) : null}

      <View style={reviewStyles.submitCard}>
        <AppText variant="h2" style={reviewStyles.submitTitle}>
          Ready to submit?
        </AppText>
        <AppText variant="body" style={reviewStyles.submitText}>
          We&rsquo;ll save your plan and send the same brief to {organizerNames}
          .{' '}
          {selectedOrganizers.length > 1
            ? 'Each one quotes separately, so you can compare them line by line.'
            : 'You&rsquo;ll get a tailored quote within a day.'}
        </AppText>

        {planSaved && !submitError ? (
          <View style={reviewStyles.savedRow}>
            <EventlyIcon name="check-circle" size={15} color={PLAN_GREEN} />
            <AppText variant="body" style={reviewStyles.savedText}>
              Plan saved
            </AppText>
          </View>
        ) : null}

        {submitError ? (
          <View style={reviewStyles.errorBox}>
            <EventlyIcon
              name="alert-circle-outline"
              size={16}
              color={colors.danger}
            />
            <AppText variant="body" style={reviewStyles.errorText}>
              {submitError}
            </AppText>
          </View>
        ) : null}

        <EventlyButton
          title={submitLabel}
          onPress={onSubmit}
          disabled={!canSubmitPlan}
          style={reviewStyles.submitButton}
          accentColor={canSubmitPlan ? PLAN_ACCENT : PLAN_BORDER}
        />

        {footnote ? (
          <View style={reviewStyles.footnoteRow}>
            <EventlyIcon
              name="shield-check-outline"
              size={13}
              color={PLAN_TEXT_MUTED}
            />
            <AppText variant="caption" style={reviewStyles.footnoteText}>
              {footnote}
            </AppText>
          </View>
        ) : null}
      </View>
    </View>
  );
}

export default ReviewStep;
