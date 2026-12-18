import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { EventlyButton, EventlyIcon, AppText } from '../../../Components';
import {
  MAX_ORGANIZERS,
  PLAN_ACCENT,
  PLAN_GREEN,
  PLAN_NAVY,
  PLAN_TEXT_MUTED,
  SORT_OPTIONS,
} from '../constants';
import { filterModalStyles, organizersStyles } from '../styles';
import { colors } from '../../../theme';
import { ratingThreshold } from '../utils';
import { absoluteFileUrl } from '../../../services/urls';
import { useWishlist } from '../../Wishlist/store';
import type {
  PlanDraft,
  PlanFiltersDTO,
  PlanOrganizerDTO,
  RecommendationArgs,
  RecommendationSort,
} from '../types';

interface FindOrganizersProps {
  filters: PlanFiltersDTO;
  draft: PlanDraft;
  searchOrganizers: (args: RecommendationArgs) => Promise<PlanOrganizerDTO[]>;
  /** Everyone on the shortlist so far, in the order they were ticked. */
  selectedOrganizerIds: string[];
  onToggleOrganizer: (id: string) => void;
  /** Offered the best matches of the first unfiltered search, to tick by default. */
  onPreselect?: (ids: string[]) => void;
  /** False once the shortlist is full — the card then says so. */
  canAddOrganizer: boolean;
  /** Done choosing; moves to the review. Used when the search finds a single
      organizer — picking them is the whole choice, so we go straight on. */
  onReviewShortlist?: () => void;
}

/** "₹2,50,000+" from the estimate's floor; the server's range string otherwise. */
function formatStartingPrice(organizer: PlanOrganizerDTO): string {
  if (typeof organizer.estMin === 'number' && organizer.estMin > 0) {
    return `\u20b9${Math.round(organizer.estMin).toLocaleString('en-IN')}+`;
  }
  return organizer.estRange;
}

function OrganizerCard({
  organizer,
  isSelected,
  canAdd,
  isFavourite,
  onToggle,
  onToggleFavourite,
}: {
  organizer: PlanOrganizerDTO;
  isSelected: boolean;
  canAdd: boolean;
  isFavourite: boolean;
  onToggle: () => void;
  onToggleFavourite: () => void;
}) {
  const unavailable = organizer.available === false;
  // A full shortlist disables the ones not on it, never the ones that are —
  // otherwise the customer cannot undo the tick that filled it.
  const blocked = unavailable || (!isSelected && !canAdd);
  // The server may send an upload path ("/api/upload/file/…"); <Image> needs
  // the full URL or it draws nothing.
  const photo = absoluteFileUrl(organizer.imageUrl);

  return (
    <Pressable
      testID={`organizer-card-${organizer.id}`}
      style={({ pressed }) => [
        organizersStyles.card,
        isSelected && organizersStyles.cardSelected,
        unavailable && organizersStyles.cardMuted,
        pressed && !blocked && organizersStyles.cardPressed,
      ]}
      onPress={onToggle}
      disabled={blocked}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isSelected, disabled: blocked }}
      accessibilityLabel={`Select ${organizer.name}`}
    >
      {photo ? (
        <Image
          source={{ uri: photo }}
          style={organizersStyles.photo}
          resizeMode="cover"
        />
      ) : (
        <View
          style={[
            organizersStyles.photo,
            organizersStyles.photoFallback,
            { backgroundColor: organizer.avatarColor },
          ]}
        >
          <AppText variant="h2" style={organizersStyles.photoInitials}>
            {organizer.initials}
          </AppText>
        </View>
      )}

      <View style={organizersStyles.body}>
        {organizer.concierge ? (
          <View style={organizersStyles.conciergePill}>
            <EventlyIcon
              name="shield-star-outline"
              size={10}
              color={colors.onPrimary}
            />
            <AppText variant="label" style={organizersStyles.conciergeText}>
              Hypie Managed
            </AppText>
          </View>
        ) : organizer.verified ? (
          <View style={organizersStyles.verifiedPill}>
            <EventlyIcon name="shield-check" size={10} color={PLAN_GREEN} />
            <AppText variant="label" style={organizersStyles.verifiedText}>
              Verified
            </AppText>
          </View>
        ) : null}

        <AppText
          variant="body"
          weight="medium"
          style={organizersStyles.name}
          numberOfLines={1}
        >
          {organizer.name}
        </AppText>

        <View style={organizersStyles.ratingRow}>
          <EventlyIcon name="star" size={13} color={colors.accent} />
          <AppText variant="caption" style={organizersStyles.ratingText}>
            {organizer.rating}
          </AppText>
          <AppText variant="caption" style={organizersStyles.reviewsText}>
            ({organizer.reviews})
          </AppText>
        </View>

        <View style={organizersStyles.locationRow}>
          <EventlyIcon
            name="map-marker-outline"
            size={12}
            color={PLAN_TEXT_MUTED}
          />
          <AppText
            variant="caption"
            style={organizersStyles.metaText}
            numberOfLines={1}
          >
            {organizer.location}
          </AppText>
        </View>

        {organizer.tags.length > 0 ? (
          <View style={organizersStyles.tagRow}>
            {organizer.tags.slice(0, 3).map(tag => (
              <View key={tag} style={organizersStyles.tag}>
                <AppText
                  variant="label"
                  style={organizersStyles.tagText}
                  numberOfLines={1}
                >
                  {tag}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}
      </View>

      <View style={organizersStyles.side}>
        <TouchableOpacity
          onPress={onToggleFavourite}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={
            isFavourite
              ? `Remove ${organizer.name} from wishlist`
              : `Add ${organizer.name} to wishlist`
          }
        >
          <EventlyIcon
            name={isFavourite ? 'heart' : 'heart-outline'}
            size={20}
            color={PLAN_ACCENT}
          />
        </TouchableOpacity>

        {unavailable ? (
          <AppText variant="caption" style={organizersStyles.unavailText}>
            Booked on{'\n'}your date
          </AppText>
        ) : (
          <AppText
            variant="bodySmall"
            style={organizersStyles.price}
            numberOfLines={1}
          >
            {formatStartingPrice(organizer)}
          </AppText>
        )}

        <TouchableOpacity
          style={[
            organizersStyles.quoteButton,
            isSelected && organizersStyles.quoteButtonOn,
            blocked && organizersStyles.quoteButtonBlocked,
          ]}
          onPress={onToggle}
          disabled={blocked}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: isSelected, disabled: blocked }}
          accessibilityLabel={`Request quote from ${organizer.name}`}
        >
          {isSelected ? (
            <EventlyIcon name="check" size={12} color={colors.onPrimary} />
          ) : null}
          <AppText
            variant="caption"
            style={
              isSelected
                ? organizersStyles.quoteButtonTextOn
                : organizersStyles.quoteButtonText
            }
          >
            {isSelected ? 'Added' : 'Request Quote'}
          </AppText>
        </TouchableOpacity>
      </View>
    </Pressable>
  );
}

function FilterModal({
  visible,
  onClose,
  filters,
  tiers,
  onToggleTier,
  rating,
  onSelectRating,
  categoryFilters,
  onToggleCategory,
  sort,
  onSelectSort,
  onClear,
}: {
  visible: boolean;
  onClose: () => void;
  filters: PlanFiltersDTO;
  tiers: string[];
  onToggleTier: (tier: string) => void;
  rating: string;
  onSelectRating: (rating: string) => void;
  categoryFilters: string[];
  onToggleCategory: (category: string) => void;
  sort: RecommendationSort;
  onSelectSort: (sort: RecommendationSort) => void;
  onClear: () => void;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={filterModalStyles.overlay} onPress={onClose}>
        <Pressable style={filterModalStyles.card} onPress={() => undefined}>
          <View style={filterModalStyles.headRow}>
            <AppText variant="h2" style={filterModalStyles.title}>
              Filters
            </AppText>
            <TouchableOpacity
              style={filterModalStyles.closeButton}
              onPress={onClose}
              accessibilityLabel="Close filters"
            >
              <EventlyIcon name="close" size={18} color={PLAN_NAVY} />
            </TouchableOpacity>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled">
            <AppText variant="caption" style={filterModalStyles.groupLabel}>
              SORT BY
            </AppText>
            <View style={filterModalStyles.pillRow}>
              {SORT_OPTIONS.slice(0, 3).map(option => {
                const on = option.value === sort;
                return (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      filterModalStyles.pill,
                      on && filterModalStyles.pillOn,
                    ]}
                    onPress={() => onSelectSort(option.value)}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: on }}
                  >
                    <AppText
                      variant="body"
                      style={
                        on
                          ? filterModalStyles.pillTextOn
                          : filterModalStyles.pillText
                      }
                    >
                      {option.label}
                    </AppText>
                  </TouchableOpacity>
                );
              })}
            </View>

            <AppText variant="caption" style={filterModalStyles.groupLabel}>
              BADGE TIER
            </AppText>
            {filters.tiers.map(tier => {
              const on = tiers.includes(tier);
              return (
                <TouchableOpacity
                  key={tier}
                  style={filterModalStyles.checkRow}
                  onPress={() => onToggleTier(tier)}
                >
                  <View
                    style={[
                      filterModalStyles.checkbox,
                      on && filterModalStyles.checkboxOn,
                    ]}
                  >
                    {on ? (
                      <EventlyIcon
                        name="check"
                        size={12}
                        color={colors.onPrimary}
                      />
                    ) : null}
                  </View>
                  <AppText variant="body" style={filterModalStyles.checkLabel}>
                    {tier}
                  </AppText>
                </TouchableOpacity>
              );
            })}

            <AppText variant="caption" style={filterModalStyles.groupLabel}>
              MINIMUM RATING
            </AppText>
            <View style={filterModalStyles.pillRow}>
              {filters.ratings.map(r => {
                const on = r === rating;
                return (
                  <TouchableOpacity
                    key={r}
                    style={[
                      filterModalStyles.pill,
                      on && filterModalStyles.pillOn,
                    ]}
                    onPress={() => onSelectRating(on ? '' : r)}
                  >
                    <AppText
                      variant="body"
                      style={
                        on
                          ? filterModalStyles.pillTextOn
                          : filterModalStyles.pillText
                      }
                    >
                      {r}
                    </AppText>
                  </TouchableOpacity>
                );
              })}
            </View>

            <AppText variant="caption" style={filterModalStyles.groupLabel}>
              CATEGORIES
            </AppText>
            {filters.categories.map(category => {
              const on = categoryFilters.includes(category);
              return (
                <TouchableOpacity
                  key={category}
                  style={filterModalStyles.checkRow}
                  onPress={() => onToggleCategory(category)}
                >
                  <View
                    style={[
                      filterModalStyles.checkbox,
                      on && filterModalStyles.checkboxOn,
                    ]}
                  >
                    {on ? (
                      <EventlyIcon
                        name="check"
                        size={12}
                        color={colors.onPrimary}
                      />
                    ) : null}
                  </View>
                  <AppText variant="body" style={filterModalStyles.checkLabel}>
                    {category}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
          <View style={filterModalStyles.footerRow}>
            <EventlyButton
              title="Clear filters"
              onPress={onClear}
              variant="outline"
              style={filterModalStyles.clearButton}
              accentColor={PLAN_ACCENT}
            />
            <EventlyButton
              title="Done"
              onPress={onClose}
              style={filterModalStyles.applyButton}
              accentColor={PLAN_ACCENT}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export function FindOrganizers({
  filters,
  draft,
  searchOrganizers,
  selectedOrganizerIds,
  onToggleOrganizer,
  onPreselect,
  canAddOrganizer,
  onReviewShortlist,
}: FindOrganizersProps) {
  const [tiers, setTiers] = useState<string[]>([]);
  const [rating, setRating] = useState('');
  const [categoryFilters, setCategoryFilters] = useState<string[]>([]);
  const [sort, setSort] = useState<RecommendationSort>('best');
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  // The heart saves to the account's wishlist, shared app-wide.
  const wishlist = useWishlist();

  const [organizers, setOrganizers] = useState<PlanOrganizerDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    const args: RecommendationArgs = {
      categories: draft.categories,
      occasion: draft.occasionId,
      guests: draft.guests || undefined,
      city: draft.city || undefined,
      area: draft.area || undefined,
      budget: draft.budget || undefined,
      eventDate: draft.eventDate || undefined,
      sort,
      minRating: rating ? ratingThreshold(rating) : undefined,
      tiers: tiers.length ? tiers : undefined,
      requireCategories: categoryFilters.length
        ? categoryFilters.map(c => c.toLowerCase())
        : undefined,
    };
    searchOrganizers(args)
      .then(result => {
        if (requestIdRef.current === requestId) {
          setOrganizers(result);
          setIsLoading(false);
          // Only the plain best-match list chooses the defaults — never a
          // filtered or re-sorted one the customer is still exploring.
          const unfiltered =
            sort === 'best' &&
            !rating &&
            tiers.length === 0 &&
            categoryFilters.length === 0;
          if (unfiltered && result.length > 1) {
            onPreselect?.(result.map(o => o.id));
          }
        }
      })
      .catch(() => {
        if (requestIdRef.current === requestId) {
          setOrganizers([]);
          setIsLoading(false);
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    tiers,
    rating,
    categoryFilters,
    sort,
    draft.categories,
    draft.occasionId,
    draft.guests,
    draft.city,
    draft.area,
    draft.budget,
    draft.eventDate,
  ]);

  const clearFilters = () => {
    setTiers([]);
    setRating('');
    setCategoryFilters([]);
    setSort('best');
  };

  const toggleTier = (tier: string) =>
    setTiers(prev =>
      prev.includes(tier) ? prev.filter(t => t !== tier) : [...prev, tier],
    );
  const toggleCategoryFilter = (category: string) =>
    setCategoryFilters(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category],
    );

  const activeFilterCount =
    tiers.length +
    (rating ? 1 : 0) +
    categoryFilters.length +
    (sort === 'best' ? 0 : 1);
  const selectedCount = selectedOrganizerIds.length;
  const sortLabel =
    SORT_OPTIONS.find(o => o.value === sort)?.label ?? 'Best match';

  // With a single organizer to choose from, picking them is the whole
  // decision — go straight on to the review.
  const handleToggle = (id: string) => {
    const adding = !selectedOrganizerIds.includes(id);
    onToggleOrganizer(id);
    if (adding && organizers.length === 1 && onReviewShortlist) {
      onReviewShortlist();
    }
  };

  return (
    <View style={organizersStyles.section}>
      {/* Sorting and filters live behind one icon; the row just says how
          many organizers matched and how they are ordered. */}
      <View style={organizersStyles.toolbar}>
        <AppText variant="caption" style={organizersStyles.toolbarText}>
          {isLoading
            ? 'Searching\u2026'
            : `${organizers.length} ${
                organizers.length === 1 ? 'organizer' : 'organizers'
              } \u00b7 ${sortLabel}`}
        </AppText>
        <TouchableOpacity
          testID="organizer-filter-button"
          style={organizersStyles.filterIcon}
          onPress={() => setFilterModalVisible(true)}
          accessibilityRole="button"
          accessibilityLabel={
            activeFilterCount > 0
              ? `Sort and filter, ${activeFilterCount} on`
              : 'Sort and filter'
          }
        >
          <EventlyIcon
            name="tune-variant"
            size={20}
            color={activeFilterCount > 0 ? PLAN_ACCENT : PLAN_NAVY}
          />
          {activeFilterCount > 0 ? (
            <View style={organizersStyles.filterDot} />
          ) : null}
        </TouchableOpacity>
      </View>

      {/* Says up front that one brief can go to several organizers — each
          quotes separately, so the customer can compare. */}
      <View style={organizersStyles.multiHint}>
        <EventlyIcon
          name="account-multiple-plus-outline"
          size={16}
          color={PLAN_ACCENT}
        />
        <AppText variant="caption" style={organizersStyles.multiHintText}>
          {selectedCount > 0
            ? `${selectedCount} of ${MAX_ORGANIZERS} selected \u00b7 ${
                canAddOrganizer
                  ? 'add more to compare quotes'
                  : 'that is the most one request can go to'
              }`
            : `Request quotes from up to ${MAX_ORGANIZERS} organizers at once and compare.`}
        </AppText>
      </View>

      {isLoading ? (
        <View style={organizersStyles.loading}>
          <ActivityIndicator color={PLAN_ACCENT} />
          <AppText variant="caption" style={organizersStyles.metaText}>
            Finding organizers…
          </AppText>
        </View>
      ) : organizers.length === 0 ? (
        <View style={organizersStyles.emptyState}>
          <EventlyIcon name="magnify-close" size={40} color={PLAN_TEXT_MUTED} />
          <AppText variant="h2" style={organizersStyles.emptyTitle}>
            No organizers match your event yet
          </AppText>
          <AppText variant="body" style={organizersStyles.emptyMessage}>
            We couldn&rsquo;t find organizers for these services in your city.
            Try broadening your categories or checking back soon.
          </AppText>
          <EventlyButton
            title="Clear filters"
            onPress={clearFilters}
            variant="outline"
            style={organizersStyles.emptyButton}
            accentColor={PLAN_ACCENT}
          />
        </View>
      ) : (
        <View style={organizersStyles.list}>
          {organizers.map(organizer => (
            <OrganizerCard
              key={organizer.id}
              organizer={organizer}
              isSelected={selectedOrganizerIds.includes(organizer.id)}
              canAdd={canAddOrganizer}
              isFavourite={wishlist.has('organizers', organizer.id)}
              onToggle={() => handleToggle(organizer.id)}
              onToggleFavourite={() =>
                wishlist.toggle('organizers', organizer.id)
              }
            />
          ))}
        </View>
      )}

      <FilterModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        filters={filters}
        tiers={tiers}
        onToggleTier={toggleTier}
        rating={rating}
        onSelectRating={setRating}
        categoryFilters={categoryFilters}
        onToggleCategory={toggleCategoryFilter}
        sort={sort}
        onSelectSort={setSort}
        onClear={clearFilters}
      />
    </View>
  );
}

export default FindOrganizers;
