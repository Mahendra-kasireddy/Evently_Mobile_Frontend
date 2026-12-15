import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, EventlyIcon } from '../../Components';
import { useAsync } from '../../hooks/useAsync';
import type { RootStackParamList } from '../../navigation/types';
import { fetchTopOrganizers } from './services';
import { TOP_ACCENT, TOP_INK, screenStyles as s } from './styles';
import { TopOrganizerCard } from './TopOrganizerCard';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const load = () => fetchTopOrganizers(50);

/** "See all" from Home's Top Organizers: every one, two to a line. */
export function TopOrganizersScreen() {
  const navigation = useNavigation<Nav>();
  const { data, loading, error, refetch } = useAsync(load, []);
  const items = data ?? [];

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      <View style={s.bar}>
        <TouchableOpacity
          style={s.back}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={6}
        >
          <EventlyIcon name="chevron-left" size={24} color={TOP_INK} />
        </TouchableOpacity>
        <AppText variant="body" style={s.title} accessibilityRole="header">
          Top Organizers
        </AppText>
        <View style={s.spacer} />
      </View>

      {loading && !data ? (
        <View style={s.centre}>
          <ActivityIndicator size="large" color={TOP_ACCENT} />
        </View>
      ) : error && !data ? (
        <View style={s.centre}>
          <AppText variant="bodySmall" style={s.muted}>
            {error.message || 'We couldn’t load the organizers.'}
          </AppText>
          <TouchableOpacity
            style={s.retry}
            onPress={refetch}
            accessibilityRole="button"
          >
            <AppText variant="buttonSmall" style={s.retryText}>
              Try again
            </AppText>
          </TouchableOpacity>
        </View>
      ) : items.length === 0 ? (
        <View style={s.centre}>
          <AppText variant="bodySmall" style={s.muted}>
            No organizers to show yet.
          </AppText>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={s.grid}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={refetch}
              tintColor={TOP_ACCENT}
            />
          }
        >
          {items.map(o => (
            <TopOrganizerCard
              key={o.id}
              organizer={o}
              layout="grid"
              onPress={() =>
                navigation.navigate('Organizer', {
                  organizerId: o.id,
                  name: o.name,
                })
              }
            />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

export default TopOrganizersScreen;
