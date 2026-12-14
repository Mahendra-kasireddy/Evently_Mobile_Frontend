import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, EventlyIcon, AppText, FadeInUp } from '../../Components';
import type { RootStackParamList } from '../../navigation/types';
import { PROFILE_ACCENT, PROFILE_COPY as COPY } from './constants';
import { useProfileContainer } from './container';
import { ProfileGroup } from './sections/ProfileGroup';
import { ProfileIdentity } from './sections/ProfileIdentity';
import { styles } from './styles';
import type { ProfileAction } from './types';
import { useScrollTopOnBlur } from '../../hooks/useScrollTopOnBlur';
import { useWishlist } from '../Wishlist/store';

type ProfileNavigationProp = NativeStackNavigationProp<RootStackParamList>;

/**
 * The account, and everything reached from it.
 *
 * Three groups — what the customer's events need, what the account itself
 * holds, and everything else — each row leading to a screen that exists. The
 * two pills carry real counts: how many packages have been saved, and how many
 * invitations are sitting with the customer for approval. A count of zero
 * shows no pill, because a badge reading "0" is noise.
 */
export function ProfileScreen() {
  /* Leaving the tab puts it back at the top for next time. */
  const scrollRef = useScrollTopOnBlur();
  const navigation = useNavigation<ProfileNavigationProp>();
  const {
    profile,
    groups,
    badges,
    isLoading,
    isError,
    errorMessage,
    isLoggingOut,
    logout,
    switchingTo,
    switchTo,
    refetch,
  } = useProfileContainer();

  const wishlist = useWishlist();
  const openSettings = () => navigation.navigate('Settings');
  // The card's Edit opens the profile editor; the Settings row opens Settings.
  const openEditProfile = () => navigation.navigate('EditProfile');

  const go = (action: ProfileAction) => {
    switch (action) {
      case 'bookings':
        return navigation.navigate('Main', { screen: 'BookingsTab' });
      case 'savedPackages':
        return navigation.navigate('Wishlist');
      case 'invitations':
        return navigation.navigate('Invitations');
      /* No booking in hand here, so the screen asks which event first. */
      case 'guestList':
        return navigation.navigate('GuestList');
      case 'payments':
        return navigation.navigate('Payments');
      case 'location':
        return navigation.navigate('Location');
      case 'notifications':
        return navigation.navigate('Notification');
      case 'editProfile':
        return openEditProfile();
      case 'settings':
        return openSettings();
      case 'listBusiness':
        // The same organizer / sub-vendor picker a signed-out visitor gets;
        // registration then joins this account rather than making another.
        return navigation.navigate('Join');
      case 'switchOrganizer':
        if (!switchingTo) switchTo('organizer');
        return;
      case 'switchVendor':
        if (!switchingTo) switchTo('vendor');
        return;
      case 'help':
        return navigation.navigate('LegalSupport');
      case 'signOut':
        // Guarded: a second tap while the first is in flight would fire two
        // logout requests and two session clears.
        if (!isLoggingOut) logout();
        return;
    }
  };

  const badgeFor = (action: ProfileAction): string => {
    if (action === 'savedPackages') {
      // The live count from the shared wishlist, so a heart tapped anywhere
      // shows here at once; the fetched figure until that has loaded.
      const n = wishlist.count || badges.savedPackages;
      return n > 0 ? COPY.savedBadge(n) : '';
    }
    if (action === 'invitations' && badges.invitationsToApprove > 0) {
      return COPY.approveBadge(badges.invitationsToApprove);
    }
    if (action === 'signOut' && isLoggingOut) return COPY.signingOut;
    if (action === 'switchOrganizer' && switchingTo === 'organizer')
      return COPY.switching;
    if (action === 'switchVendor' && switchingTo === 'vendor')
      return COPY.switching;
    return '';
  };

  if (isLoading && !profile) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={PROFILE_ACCENT} />
          <AppText variant="body" style={styles.loadingText}>
            {COPY.loading}
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  if (isError && !profile) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.centered}>
          <AppText variant="h2" style={styles.errorTitle}>
            {COPY.errorTitle}
          </AppText>
          <AppText variant="body" style={styles.errorText}>
            {errorMessage ?? 'Something went wrong.'}
          </AppText>
          <TouchableOpacity
            style={styles.retryButton}
            activeOpacity={0.8}
            onPress={refetch}
            accessibilityRole="button"
          >
            <EventlyIcon name="refresh" size={16} color={PROFILE_ACCENT} />
            <AppText variant="caption" style={styles.retryText}>
              {COPY.retry}
            </AppText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (!profile)
    return <SafeAreaView style={styles.container} edges={['top']} />;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Pushed from Home's avatar rather than selected in the tab bar, so it
          needs the back arrow every other pushed screen has. */}
      <AppHeader title={COPY.title} />
      <ScrollView
        ref={scrollRef as never}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <FadeInUp>
          <ProfileIdentity profile={profile} onEdit={openEditProfile} />
        </FadeInUp>
        {groups.map((group, index) => (
          <FadeInUp key={group.key} delay={90 * (index + 1)}>
            <ProfileGroup group={group} badgeFor={badgeFor} onPress={go} />
          </FadeInUp>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

export default ProfileScreen;
