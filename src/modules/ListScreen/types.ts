import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import type { EventCard } from '../PublicEvents/types';
import type { WishlistKind } from '../Wishlist/types';
import type {
  BookedEventViewModel,
  CouponOffer,
  CurrentEventViewModel,
} from '../Home/types';

/** Every Home "See all". Add a kind in sources.ts. */
export type ListKind =
  | 'organizers'
  | 'packages'
  | 'events'
  | 'eventsNear'
  | 'coupons'
  | 'yourEvents'
  | 'occasions'
  | 'bookings';

/** What a tile may need to open itself. */
export interface ListContext {
  navigation: NativeStackNavigationProp<RootStackParamList>;
  openEvent: (event: CurrentEventViewModel) => void;
  showCoupon: (coupon: CouponOffer) => void;
}

/** One photo tile in the gallery. */
export interface ListTile {
  id: string;
  title: string;
  /** The small line under the title: "★ 4.6 · Hyderabad", "From ₹45,000". */
  subtitle: string;
  /** Absolute photo URI — '' for `fallbackImage`, else the big `initials`. */
  imageUri: string;
  fallbackImage?: number;
  /** Set big on the tile's colour when there is no picture ("MP", "20%"). */
  initials: string;
  color: string;
  /** All the words the search matches. */
  searchText: string;
  /** The values each filter reads: { city: 'Hyderabad', occasion: 'Wedding' }. */
  facets: Record<string, string>;
  /** The values each sort reads; a missing value always sorts last. */
  sortBy: Record<string, number | string | undefined>;
  open: (ctx: ListContext) => void;
  /** Your events keep their own deck design; the event behind the tile. */
  event?: CurrentEventViewModel;
  /** Bookings: the booked event behind the tile (drawn as the deck). */
  booked?: BookedEventViewModel;
  /** Coupons keep their own card; the coupon behind the tile. */
  coupon?: CouponOffer;
  /** Events near you keep their Home card; the event behind the tile. */
  card?: EventCard;
  /** Which wishlist the tile's heart saves to; no heart when absent. */
  wishKind?: WishlistKind;
}

/** A filter row in the sheet: its options are the values the tiles carry. */
export interface ListFacet {
  key: string;
  title: string;
}

export interface ListSort {
  key: string;
  label: string;
  field: string;
  dir: 'asc' | 'desc';
}

export interface ListConfig {
  title: string;
  unit: string;
  empty: string;
  placeholder: string;
  facets: ListFacet[];
  /** The first is the default. */
  sorts: ListSort[];
}
