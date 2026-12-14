import { apiClient } from '../../services/apiClient';
import type { WishlistDTO, WishlistIds, WishlistKind } from './types';

/*
 * No account id is ever sent: the server reads the signed-in account from the
 * token, so no client can read or change somebody else's list.
 */
const ENDPOINT = '/wishlist';

export async function fetchWishlist(): Promise<WishlistDTO> {
  const { data } = await apiClient.get<Partial<WishlistDTO>>(ENDPOINT);
  return {
    organizers: Array.isArray(data?.organizers) ? data.organizers : [],
    packages: Array.isArray(data?.packages) ? data.packages : [],
    events: Array.isArray(data?.events) ? data.events : [],
  };
}

export async function fetchWishlistIds(): Promise<WishlistIds> {
  const { data } = await apiClient.get<Partial<WishlistIds>>(`${ENDPOINT}/ids`);
  return {
    organizers: Array.isArray(data?.organizers) ? data.organizers : [],
    packages: Array.isArray(data?.packages) ? data.packages : [],
    events: Array.isArray(data?.events) ? data.events : [],
  };
}

export async function addToWishlist(
  kind: WishlistKind,
  id: string,
): Promise<void> {
  await apiClient.post(`${ENDPOINT}/${kind}/${id}`);
}

export async function removeFromWishlist(
  kind: WishlistKind,
  id: string,
): Promise<void> {
  await apiClient.delete(`${ENDPOINT}/${kind}/${id}`);
}
