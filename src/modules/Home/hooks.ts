import { useCallback } from 'react';
import { useWishlist } from '../Wishlist/store';
import { useAsync, type AsyncResult } from '../../hooks/useAsync';
import {
  useAsyncCallback,
  type AsyncCallbackResult,
} from '../../hooks/useAsyncCallback';
import { fetchHomeFeed, fetchOrganizerProfile } from './services';
import type { HomeFeedDTO, OrganizerProfileDTO } from './types';

export function useHomeFeed(): AsyncResult<HomeFeedDTO> {
  return useAsync(fetchHomeFeed, []);
}

/** "View Profile" — loaded on demand, when the sheet opens. */
export function useOrganizerProfile(): AsyncCallbackResult<
  [string],
  OrganizerProfileDTO
> {
  return useAsyncCallback(fetchOrganizerProfile);
}

/**
 * Which packages are on the wishlist, and the tap that changes it.
 *
 * Read from the shared wishlist store, so the heart on a Home package is the
 * same heart as on the List screen and in the Wishlist itself. The heart
 * flips at once and is put back if the server refuses.
 */
export function useSavedPackageIds() {
  const wishlist = useWishlist();
  const savedPackageIds = wishlist.ids.packages;
  const { toggle } = wishlist;
  const toggleSavedPackage = useCallback(
    (packageId: string) => toggle('packages', packageId),
    [toggle],
  );
  return { savedPackageIds, toggleSavedPackage };
}
