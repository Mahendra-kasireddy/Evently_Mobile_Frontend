import { useState } from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { AppHeader, EventlyIcon, AppText, FadeInUp } from '../../Components';
import { useOpenWithOrganizer } from '../Chat';
import { colors } from '../../theme';
import type { RootStackParamList } from '../../navigation/types';
import { WORKSPACE_ACCENT, WORKSPACE_COPY } from './constants';
import { useWorkspaceContainer } from './container';
import { WorkspaceEvent } from './sections/WorkspaceEvent';
import { IdeasRow, InvitationRow } from './sections/WorkspaceRows';
import {
  Milestones,
  Payment,
  Tasks,
  Timeline,
} from './sections/WorkspaceSections';
import { ReviewPrompt } from './sections/ReviewPrompt';
import { MessageFab } from './sections/MessageFab';
import { LeaveReviewSheet, useCanReview } from '../Organizer';
import { styles } from './styles';
import { screenUi } from './premium.styles';

/** Room under the scroll so the message button never covers the last card. */
const BAR_SPACE = 96;

type WorkspaceNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Workspace'
>;
type WorkspaceRouteProp = RouteProp<RootStackParamList, 'Workspace'>;

/**
 * One booking's workspace.
 *
 * Reached from two places — the Home "BOOKED" card and a row in My Bookings —
 * so back always goes to My Bookings rather than popping to whichever screen
 * happened to open it. From Home that is a deliberate step sideways into the
 * bookings list, which is where the customer's other events are.
 */
export function WorkspaceScreen() {
  const navigation = useNavigation<WorkspaceNavigationProp>();
  const { params } = useRoute<WorkspaceRouteProp>();
  const canReview = useCanReview(params.bookingId);
  const [reviewOpen, setReviewOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const openThread = useOpenWithOrganizer();
  const {
    workspace,
    ideaCounts,
    latestFromOrganizer,
    invitation,
    guestSummary,
    guests,
    isLoading,
    isError,
    errorMessage,
    refetch,
  } = useWorkspaceContainer(params.bookingId);

  /*
   * Back returns where the customer came from, and nothing else.
   *
   * This used to force every exit onto the events list: opened from Home, the
   * back arrow REPLACED the workspace with a pushed copy of that list, so
   * "back" landed somewhere the customer had never been, and its own back
   * arrow then led to a third screen that looked identical to the second.
   */
  const goBack = () => navigation.goBack();

  // Until the booking loads there is no occasion to name the workspace after,
  // so the header carries whatever name the caller already knew.
  const headerTitle =
    workspace?.workspaceName ??
    params.workspaceName ??
    WORKSPACE_COPY.fallbackName;

  const header = <AppHeader title={headerTitle} compact onBackPress={goBack} />;

  if (isLoading && !workspace) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {header}
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
          <AppText variant="body" style={styles.loadingText}>
            {WORKSPACE_COPY.loading}
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  if (isError && !workspace) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {header}
        <View style={styles.centered}>
          <AppText variant="body" style={styles.errorText}>
            {errorMessage ?? 'Something went wrong.'}
          </AppText>
          <TouchableOpacity
            style={styles.retryButton}
            activeOpacity={0.8}
            onPress={refetch}
            accessibilityRole="button"
          >
            <EventlyIcon name="refresh" size={16} color={WORKSPACE_ACCENT} />
            <AppText variant="caption" style={styles.retryText}>
              {WORKSPACE_COPY.retry}
            </AppText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (!workspace) return null;

  const openIdeas = () =>
    navigation.navigate('IdeaBoard', {
      bookingId: workspace.id,
      organizerName: workspace.organizerName ?? undefined,
      authorName: workspace.customerName ?? undefined,
    });

  const messageOrganizer = () => {
    if (!workspace.organizerId || openThread.loading) return;
    openThread
      .execute(workspace.organizerId)
      .then(conversation =>
        navigation.navigate('Conversation', {
          conversationId: conversation.id,
          withName: workspace.organizerName ?? undefined,
        }),
      )
      .catch(() => undefined);
  };

  const openGuests = () =>
    navigation.navigate('GuestList', {
      bookingId: workspace.id,
      title: workspace.title,
    });

  const openInvitation = () =>
    navigation.navigate('Invitations', {
      bookingId: workspace.id,
      organizerName: workspace.organizerName ?? undefined,
    });

  return (
    /*
     * No top safe-area edge: the photo runs under the status bar, and its own
     * buttons are inset instead.
     */
    <View style={[styles.container, screenUi.page]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: BAR_SPACE + insets.bottom }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={refetch} />
        }
      >
        <WorkspaceEvent
          data={workspace}
          guests={guests}
          guestSummary={guestSummary}
          onBack={goBack}
          onOpenGuests={openGuests}
        />

        {/* The invitation and the ideas board, one row each — every part of
            the workspace on one scroll, no tabs to find them behind. */}
        <InvitationRow
          invitation={invitation}
          guests={guestSummary}
          organizerName={workspace.organizerName}
          onPress={openInvitation}
        />
        <IdeasRow
          counts={ideaCounts}
          latest={latestFromOrganizer}
          organizerName={workspace.organizerName}
          onPress={openIdeas}
        />

        <FadeInUp>
          {/* Only for a delivered booking this customer has not reviewed —
              both decided by the server, so the ask never repeats. */}
          {canReview.data?.canReview ? (
            <ReviewPrompt
              organizerName={workspace.organizerName}
              onPress={() => setReviewOpen(true)}
            />
          ) : null}
          <Milestones data={workspace} />
          {/* What is owed, then who is doing what, then what has happened. */}
          <Payment data={workspace} />
          <Tasks data={workspace} />
          <Timeline data={workspace} />
        </FadeInUp>
      </ScrollView>

      {/* Message the organizer: a round button floating over the bottom
          right of the page. */}
      {workspace.organizerId && workspace.organizerName ? (
        <MessageFab
          name={workspace.organizerName}
          initials={workspace.organizerInitials}
          color={workspace.organizerAvatarColor}
          busy={openThread.loading}
          onPress={messageOrganizer}
        />
      ) : null}

      <LeaveReviewSheet
        visible={reviewOpen}
        bookingId={workspace.id}
        onClose={() => setReviewOpen(false)}
        onPosted={() => {
          setReviewOpen(false);
          // Re-asks the server rather than assuming: the prompt disappears
          // because the review is stored, not because the sheet closed.
          canReview.refetch();
        }}
      />
    </View>
  );
}

export default WorkspaceScreen;
