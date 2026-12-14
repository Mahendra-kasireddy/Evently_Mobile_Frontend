import { apiClient } from '../../services/apiClient';
import {
  GET_USER_DETAILS_ENDPOINT,
  LOGOUT_ENDPOINT,
  MY_INVITATIONS_ENDPOINT,
  WISHLIST_IDS_ENDPOINT,
} from './constants';
import type { UserDetailsDTO } from './types';
import type { ProfileBadges } from './types';

export async function getUserDetails(): Promise<UserDetailsDTO> {
  const { data } = await apiClient.get<UserDetailsDTO>(
    GET_USER_DETAILS_ENDPOINT,
  );
  return data;
}

export async function logout(): Promise<void> {
  await apiClient.post(LOGOUT_ENDPOINT);
}

/**
 * The two numbers the menu wears as pills.
 *
 * Both come from endpoints that already exist. Neither is worth failing the
 * screen over — a profile that will not open because a badge count could not be
 * fetched is a bad trade — so each falls back to zero and the pill simply does
 * not appear.
 */
export async function fetchProfileBadges(): Promise<ProfileBadges> {
  const [saved, invitations] = await Promise.all([
    // Everything on the wishlist — organizers, packages and events.
    apiClient
      .get<Record<string, unknown>>(WISHLIST_IDS_ENDPOINT)
      .then(({ data }) =>
        Object.values(data ?? {}).reduce<number>(
          (n, list) => n + (Array.isArray(list) ? list.length : 0),
          0,
        ),
      )
      .catch(() => 0),
    apiClient
      .get<Array<{ status?: string }>>(MY_INVITATIONS_ENDPOINT)
      // "Sent" is the state that is waiting on the customer: the organizer has
      // shared it and nobody has approved it yet.
      .then(({ data }) =>
        Array.isArray(data) ? data.filter(i => i.status === 'sent').length : 0,
      )
      .catch(() => 0),
  ]);

  return { savedPackages: saved, invitationsToApprove: invitations };
}
