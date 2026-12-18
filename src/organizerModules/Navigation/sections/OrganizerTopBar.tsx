import { useNavigation } from '@react-navigation/native';
import { OrgScreenHeader } from '../../Shared/ui';

/**
 * The header on an organizer tab: the organizer kit's header with the tab's
 * name and a round back button. Back on a tab returns to Home (the tab
 * navigator's first tab), as on every other screen.
 */
export function OrganizerTopBar({ title }: { title: string }) {
  const navigation = useNavigation();
  return (
    <OrgScreenHeader
      title={title}
      onBack={() => {
        if (navigation.canGoBack()) navigation.goBack();
      }}
    />
  );
}

export default OrganizerTopBar;
