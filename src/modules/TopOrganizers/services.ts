import { apiClient } from '../../services/apiClient';
import type { OrganizerDTO } from '../Home/types';

/** GET /organizer/getTopOrganizers — the best-ranked active organizers, anywhere. */
export async function fetchTopOrganizers(limit = 12): Promise<OrganizerDTO[]> {
  const { data } = await apiClient.get<OrganizerDTO[]>(
    '/organizer/getTopOrganizers',
    { params: { limit } },
  );
  return Array.isArray(data) ? data : [];
}
