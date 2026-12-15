import { useCallback, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Share,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EventlyIcon, AppText } from '../../Components';
import type { RootStackParamList } from '../../navigation/types';
import { useOpenWithOrganizer } from '../Chat';
import { ORGANIZER_COPY as COPY, ORG_ACCENT } from './constants';
import { useOrganizerContainer } from './container';
import { AssuranceCard } from './sections/AssuranceCard';
import { AvailabilityCard } from './sections/AvailabilityCard';
import { Handles } from './sections/Handles';
import { OrganizerHero, OrganizerStats } from './sections/OrganizerHero';
import { QuoteFooter } from './sections/QuoteFooter';
import { RatingPanel } from './sections/RatingPanel';
import { ReviewPreview } from './sections/ReviewPreview';
import { styles } from './styles';
import { P_INK, P_MUTED, ps } from './profile.styles';
import { useWishlist } from '../Wishlist/store';

type ProfileTab = 'about' | 'gallery' | 'reviews';
const TABS: Array<{ key: ProfileTab; label: string }> = [
  { key: 'about', label: 'About' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'reviews', label: 'Reviews' },
];

type OrganizerRouteProp = RouteProp<RootStackParamList, 'Organizer'>;
type OrganizerNavigationProp = NativeStackNavigationProp<RootStackParamList>;

/**
 * One organizer, in full.
 *
 * Replaces the bottom sheet the list used to open. A sheet was the right size
 * for four facts; it is the wrong size for a portfolio, a service list and a
 * body of reviews — and it gave the customer nowhere to act from without
 * dismissing what they were reading.
 *
 * The column is ordered the way the decision is made: who they are, whether
 * they are free, what Evently guarantees, what their work looks like, what
 * they take on, and what other customers said. Every section removes itself
 * when the organizer has not supplied it, so an incomplete profile reads as
 * short rather than as a column of blanks.
 */
export function OrganizerScreen() {
  const navigation = useNavigation<OrganizerNavigationProp>();
  const { params } = useRoute<OrganizerRouteProp>();
  const {
    organizer,
    summary,
    bars,
    latestReview,
    isLoading,
    isError,
    errorMessage,
    refetch,
  } = useOrganizerContainer(params.organizerId);
  const wishlist = useWishlist();
  const [tab, setTab] = useState<ProfileTab>('about');
  const [aboutOpen, setAboutOpen] = useState(false);

  /*
   * "Request a quote" opens the plan wizard with this organizer already
   * chosen, rather than firing a request from here.
   *
   * An organizer cannot price an event they know nothing about: the request
   * DTO needs the occasion at minimum, and the wizard is where the customer
   * gives it. Sending a blank brief straight from this button would put a
   * request nobody can answer into an organizer's inbox, and tell the
   * customer it had been "sent".
   */
  const openPlan = useCallback(
    (eventDate?: string) => {
      if (!organizer) return;
      navigation.navigate('Main', {
        screen: 'Plan',
        params: {
          organizerId: organizer.id,
          ...(eventDate ? { eventDate } : {}),
        },
      });
    },
    [navigation, organizer],
  );

  const openThread = useOpenWithOrganizer();

  /**
   * Opens the thread with this organizer.
   *
   * The conversation is created on first contact server-side and returned the
   * same way on every later tap, so this never makes a second thread — and
   * navigation waits for the id rather than guessing one.
   */
  const messageOrganizer = useCallback(() => {
    if (!organizer || openThread.loading) return;
    openThread
      .execute(organizer.id)
      .then(conversation =>
        navigation.navigate('Conversation', {
          conversationId: conversation.id,
          withName: organizer.name,
        }),
      )
      // Nothing opened, so nothing is claimed: the button simply stays live.
      .catch(() => {});
  }, [navigation, openThread, organizer]);

  const openReviews = useCallback(() => {
    if (!organizer) return;
    navigation.navigate('OrganizerReviews', {
      organizerId: organizer.id,
      name: organizer.name,
    });
  }, [navigation, organizer]);

  if (isLoading && !organizer) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={ORG_ACCENT} />
          <AppText variant="body" style={styles.loadingText}>
            {COPY.loading}
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  if (!organizer) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.centered}>
          <AppText variant="h2" style={styles.errorTitle}>
            {COPY.errorTitle}
          </AppText>
          {isError ? (
            <AppText variant="body" style={styles.errorText}>
              {errorMessage ?? 'Something went wrong.'}
            </AppText>
          ) : null}
          <TouchableOpacity
            style={styles.retryButton}
            activeOpacity={0.8}
            onPress={refetch}
            accessibilityRole="button"
          >
            <EventlyIcon name="refresh" size={16} color={ORG_ACCENT} />
            <AppText variant="label" style={styles.retryText}>
              {COPY.retry}
            </AppText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const saved = wishlist.has('organizers', organizer.id);
  const share = () => {
    Share.share({
      message: [organizer.name, organizer.category, organizer.placeLabel]
        .filter(Boolean)
        .join(' · ')
        .concat(' — on Hypie'),
    }).catch(() => undefined);
  };
  const longAbout = organizer.about.length > 180;

  return (
    <SafeAreaView style={ps.page} edges={['top']}>
      {/* Back · "Organizer" · heart · share. */}
      <View style={ps.bar}>
        <TouchableOpacity
          style={ps.round}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <EventlyIcon name="chevron-left" size={24} color={P_INK} />
        </TouchableOpacity>
        <AppText variant="body" style={ps.barTitle} accessibilityRole="header">
          Organizer
        </AppText>
        <TouchableOpacity
          style={ps.round}
          onPress={() => wishlist.toggle('organizers', organizer.id)}
          accessibilityRole="button"
          accessibilityState={{ selected: saved }}
          accessibilityLabel={
            saved ? 'Remove from wishlist' : 'Add to wishlist'
          }
          testID="organizer-wishlist"
        >
          <EventlyIcon
            name={saved ? 'heart' : 'heart-outline'}
            size={21}
            color={saved ? '#ff5a7a' : P_INK}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={ps.round}
          onPress={share}
          accessibilityRole="button"
          accessibilityLabel="Share this organizer"
        >
          <EventlyIcon name="share-variant-outline" size={20} color={P_INK} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={ps.scroll}
        showsVerticalScrollIndicator={false}
      >
        <OrganizerHero
          organizer={organizer}
          onMessage={messageOrganizer}
          isOpeningMessage={openThread.loading}
        />

        <View style={ps.sheet}>
          <OrganizerStats organizer={organizer} reviews={summary.total} />

          <View style={ps.tabs} accessibilityRole="tablist">
            {TABS.map(t => {
              const on = t.key === tab;
              return (
                <TouchableOpacity
                  key={t.key}
                  style={ps.tab}
                  onPress={() => setTab(t.key)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: on }}
                  testID={`organizer-tab-${t.key}`}
                >
                  <AppText
                    variant="body"
                    style={[ps.tabText, on && ps.tabTextOn]}
                  >
                    {t.label}
                  </AppText>
                  {on ? <View style={ps.tabLine} /> : null}
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={ps.tabBody}>
            {tab === 'about' ? (
              <>
                {organizer.about ? (
                  <>
                    <AppText variant="body" style={ps.aboutTitle}>
                      About
                    </AppText>
                    <AppText
                      variant="bodySmall"
                      style={ps.aboutText}
                      numberOfLines={aboutOpen ? undefined : 4}
                    >
                      {organizer.about}
                    </AppText>
                    {longAbout ? (
                      <TouchableOpacity
                        onPress={() => setAboutOpen(v => !v)}
                        hitSlop={6}
                      >
                        <AppText
                          variant="bodySmall"
                          style={[ps.aboutText, ps.readMore]}
                        >
                          {aboutOpen ? 'Show less' : 'Read more'}
                        </AppText>
                      </TouchableOpacity>
                    ) : null}
                  </>
                ) : null}
                {organizer.placeLabel ? (
                  <View style={ps.place}>
                    <EventlyIcon
                      name="map-marker-outline"
                      size={18}
                      color={P_MUTED}
                    />
                    <AppText variant="bodySmall" style={ps.placeText}>
                      {organizer.placeLabel}
                    </AppText>
                  </View>
                ) : null}
                {organizer.availability ? (
                  <AvailabilityCard
                    availability={organizer.availability}
                    onHoldDate={() => openPlan(organizer.availability?.dateIso)}
                  />
                ) : null}
                <AssuranceCard items={organizer.assurances} />
                <Handles items={organizer.handles} />
              </>
            ) : tab === 'gallery' ? (
              organizer.photos.length > 0 ? (
                <>
                  <AppText variant="body" style={ps.galleryHead}>
                    {'Photos '}
                    <AppText variant="body" style={ps.galleryCount}>
                      {`(${organizer.photos.length})`}
                    </AppText>
                  </AppText>
                  <View style={ps.grid}>
                    {organizer.photos.map(uri => (
                      <Image
                        key={uri}
                        source={{ uri }}
                        style={ps.photo}
                        resizeMode="cover"
                      />
                    ))}
                  </View>
                </>
              ) : (
                <AppText variant="bodySmall" style={ps.empty}>
                  {organizer.name} hasn’t added any photos yet.
                </AppText>
              )
            ) : (
              <>
                <RatingPanel
                  rating={
                    summary.total > 0 ? summary.average : organizer.rating
                  }
                  reviews={summary.total}
                  bars={bars}
                  onPressReviews={openReviews}
                />
                {latestReview ? (
                  <ReviewPreview
                    review={latestReview}
                    showAll={summary.total > 1}
                    onPressAll={openReviews}
                  />
                ) : null}
              </>
            )}
          </View>
        </View>
      </ScrollView>

      <QuoteFooter
        typicalLabel={organizer.typicalLabel}
        responseHours={organizer.responseHours}
        hasRequested={false}
        isRequesting={false}
        errorMessage={null}
        onPress={() => openPlan()}
      />
    </SafeAreaView>
  );
}

export default OrganizerScreen;
