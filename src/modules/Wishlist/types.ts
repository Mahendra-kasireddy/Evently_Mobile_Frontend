import type { OrganizerDTO, PackageItemDTO } from '../Home/types';
import type { EventCard } from '../PublicEvents/types';

/** What a wishlist holds — also the URL segment of `/wishlist/:kind/:id`. */
export type WishlistKind = 'organizers' | 'packages' | 'events';

export const WISHLIST_KINDS: WishlistKind[] = [
  'organizers',
  'packages',
  'events',
];

/** GET /wishlist/ids — newest save first. */
export type WishlistIds = Record<WishlistKind, string[]>;

/** GET /wishlist — the live documents, as the cards elsewhere read them. */
export interface WishlistDTO {
  organizers: OrganizerDTO[];
  packages: PackageItemDTO[];
  events: EventCard[];
}
