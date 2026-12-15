import { useCallback } from 'react';
import { useAsync } from '../../hooks/useAsync';
import { absoluteFileUrl } from '../../services/urls';
import { artFor } from '../../Components/OccasionArt';
import { formatINR } from '../Home/utils';
import type {
  BookedEventViewModel,
  CouponOffer,
  CurrentEventViewModel,
  OccasionTile,
  OrganizerDTO,
  PackageItemDTO,
} from '../Home/types';
import { formatDateSpan } from '../PublicEvents/constants';
import { browseEvents } from '../PublicEvents/services';
import type { EventCard } from '../PublicEvents/types';
import { search } from '../Search/services';
import type { ListConfig, ListKind, ListTile } from './types';

const ORDER = {
  key: 'featured',
  label: 'Featured',
  field: 'order',
  dir: 'asc',
} as const;

/** Each kind's heading, words, filters and sorts. */
export const LIST_CONFIG: Record<ListKind, ListConfig> = {
  organizers: {
    title: 'Organizers near you',
    unit: 'organizers',
    empty: 'No organizers to show yet.',
    placeholder: 'Search organizers',
    facets: [{ key: 'city', title: 'City' }],
    sorts: [
      { key: 'rating', label: 'Top rated', field: 'rating', dir: 'desc' },
      { key: 'events', label: 'Most events', field: 'events', dir: 'desc' },
      { key: 'price', label: 'Lowest price', field: 'price', dir: 'asc' },
      { key: 'name', label: 'A–Z', field: 'name', dir: 'asc' },
    ],
  },
  packages: {
    title: 'Packages',
    unit: 'packages',
    empty: 'No packages to show yet.',
    placeholder: 'Search packages',
    facets: [{ key: 'occasion', title: 'Occasion' }],
    sorts: [
      ORDER,
      {
        key: 'priceLow',
        label: 'Price: low to high',
        field: 'price',
        dir: 'asc',
      },
      {
        key: 'priceHigh',
        label: 'Price: high to low',
        field: 'price',
        dir: 'desc',
      },
    ],
  },
  events: {
    title: 'Popular events',
    unit: 'events',
    empty: 'No events coming up.',
    placeholder: 'Search events',
    facets: [
      { key: 'category', title: 'Category' },
      { key: 'city', title: 'City' },
    ],
    sorts: [
      { key: 'popular', label: 'Most popular', field: 'order', dir: 'asc' },
      { key: 'soon', label: 'Soonest', field: 'start', dir: 'asc' },
      { key: 'price', label: 'Lowest price', field: 'price', dir: 'asc' },
    ],
  },
  eventsNear: {
    title: 'Events near you',
    unit: 'events',
    empty: 'No events coming up.',
    placeholder: 'Search events',
    facets: [
      { key: 'category', title: 'Category' },
      { key: 'city', title: 'City' },
    ],
    sorts: [
      { key: 'soon', label: 'Soonest', field: 'start', dir: 'asc' },
      { key: 'price', label: 'Lowest price', field: 'price', dir: 'asc' },
    ],
  },
  coupons: {
    title: 'Coupons for you',
    unit: 'offers',
    empty: 'No offers running right now.',
    placeholder: 'Search coupons',
    facets: [],
    sorts: [
      ORDER,
      { key: 'code', label: 'Code A–Z', field: 'code', dir: 'asc' },
    ],
  },
  occasions: {
    title: 'Plan any celebration',
    unit: 'occasions',
    empty: 'No occasions to show yet.',
    placeholder: 'Search occasions',
    facets: [],
    sorts: [ORDER, { key: 'name', label: 'A–Z', field: 'name', dir: 'asc' }],
  },
  bookings: {
    title: 'Your bookings',
    unit: 'bookings',
    empty: 'Nothing booked yet. Accept a quote and pay the advance to book.',
    placeholder: 'Search your bookings',
    facets: [{ key: 'occasion', title: 'Occasion' }],
    sorts: [
      { key: 'soonest', label: 'Soonest first', field: 'days', dir: 'asc' },
      { key: 'latest', label: 'Latest first', field: 'days', dir: 'desc' },
    ],
  },
  yourEvents: {
    title: 'Your events',
    unit: 'events',
    empty: 'Plans you start and requests you send will appear here.',
    placeholder: 'Search your events',
    facets: [
      { key: 'occasion', title: 'Occasion' },
      { key: 'stage', title: 'Stage' },
    ],
    sorts: [
      { key: 'soonest', label: 'Soonest first', field: 'days', dir: 'asc' },
      { key: 'latest', label: 'Latest first', field: 'days', dir: 'desc' },
    ],
  },
};

const PHOTO: Record<string, number> = {
  wedding: require('../../assets/images/MrandMrs.webp'),
  anniversary: require('../../assets/images/MrandMrs.webp'),
  birthday: require('../../assets/images/login_hero_birthday.webp'),
  naming: require('../../assets/images/login_hero_naming.jpg'),
  corporate: require('../../assets/images/Corporate.jpeg'),
  housewarming: require('../../assets/images/flowers_workspace.webp'),
};
const OCCASION_LABEL: Record<string, string> = {
  wedding: 'Wedding',
  birthday: 'Birthday',
  housewarming: 'Housewarming',
  naming: 'Naming',
  anniversary: 'Anniversary',
  corporate: 'Corporate',
};

const PALETTE = [
  '#5b3fd1',
  '#c2416b',
  '#0e8a68',
  '#c7741a',
  '#2554b8',
  '#7c5cdb',
];
const colorFor = (id: string) =>
  PALETTE[[...id].reduce((n, c) => n + c.charCodeAt(0), 0) % PALETTE.length];
const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() ?? '')
    .join('');
const positive = (n: number | undefined | null) => (n && n > 0 ? n : undefined);
const cleanTitle = (t: string) =>
  (t ?? '').replace(/\s*[·•|\-–—]\s*\d{4}-\d{2}-\d{2}\s*$/, '').trim();

export function organizerTile(o: OrganizerDTO, order = 0): ListTile {
  const photo =
    o.coverPhoto?.url || o.profilePhoto?.url || o.gallery?.[0]?.url || '';
  const where = o.city || o.location;
  const rating = o.rating > 0 ? `★ ${o.rating.toFixed(1)}` : 'New';
  return {
    id: o.id,
    title: o.name,
    subtitle: [rating, where].filter(Boolean).join(' · '),
    imageUri: absoluteFileUrl(photo),
    initials: o.initials || initialsOf(o.name),
    color: o.avatarColor || colorFor(o.id),
    searchText: [o.name, where, ...(o.tags ?? [])].join(' '),
    facets: { city: where ?? '' },
    sortBy: {
      order,
      rating: positive(o.rating),
      events: o.events,
      price: positive(o.basePrice),
      name: o.name.toLowerCase(),
    },
    open: ({ navigation }) =>
      navigation.navigate('Organizer', { organizerId: o.id, name: o.name }),
    wishKind: 'organizers',
  };
}

export function packageTile(p: PackageItemDTO, order = 0): ListTile {
  const price = p.price > 0 ? `From ${formatINR(p.price)}` : p.budget;
  return {
    id: p.id,
    title: p.title,
    subtitle: [price, p.guests].filter(Boolean).join(' · '),
    imageUri: absoluteFileUrl(p.photoUrl),
    fallbackImage: PHOTO[p.art] ?? PHOTO.wedding,
    initials: initialsOf(p.title),
    color: colorFor(p.id),
    searchText: [
      p.title,
      p.guests,
      p.budget,
      ...(p.tags ?? []),
      p.organizer?.name ?? '',
    ].join(' '),
    facets: { occasion: OCCASION_LABEL[p.art] ?? '' },
    sortBy: { order, price: positive(p.price) },
    wishKind: 'packages',
    open: ({ navigation }) =>
      navigation.navigate('Main', {
        screen: 'Plan',
        params: { occasionId: p.art },
      }),
  };
}

export function eventTile(e: EventCard, order = 0): ListTile {
  const dates = formatDateSpan(e.startDateTime, e.endDateTime, e.timezone);
  const start = Date.parse(e.startDateTime);
  return {
    id: e.id,
    title: e.title,
    subtitle: [dates, e.city].filter(Boolean).join(' · '),
    imageUri: absoluteFileUrl(e.coverUrl),
    initials: initialsOf(e.title),
    color: colorFor(e.id),
    searchText: [e.title, e.category, e.venueName, e.city].join(' '),
    facets: { category: e.category ?? '', city: e.city ?? '' },
    sortBy: {
      order,
      start: Number.isFinite(start) ? start : undefined,
      price: e.startingPrice > 0 ? e.startingPrice : e.soldOut ? undefined : 0,
    },
    open: ({ navigation }) =>
      navigation.navigate('PublicEventDetail', { eventId: e.id }),
    card: e,
    wishKind: 'events',
  };
}

export function couponTile(c: CouponOffer, order = 0): ListTile {
  return {
    id: c.id,
    title: c.title,
    subtitle: [c.code, c.terms].filter(Boolean).join(' · '),
    imageUri: '',
    initials: c.valueLabel,
    color: c.tone === 'navy' ? '#1a2e5a' : '#d9462f',
    searchText: [c.title, c.code, c.terms, c.description].join(' '),
    facets: {},
    sortBy: { order, code: c.code.toLowerCase() },
    open: ({ showCoupon }) => showCoupon(c),
    coupon: c,
  };
}

export function occasionTile(o: OccasionTile, order = 0): ListTile {
  return {
    id: o.id,
    title: o.label,
    subtitle: o.note,
    imageUri: o.photoUrl,
    fallbackImage: PHOTO[o.art] ?? PHOTO.wedding,
    initials: initialsOf(o.label),
    color: colorFor(o.id),
    searchText: [o.label, o.note].join(' '),
    facets: {},
    sortBy: { order, name: o.label.toLowerCase() },
    open: ({ navigation }) =>
      navigation.navigate('Main', {
        screen: 'Plan',
        params: { occasionId: o.id },
      }),
  };
}

export function bookedTile(b: BookedEventViewModel, order = 0): ListTile {
  const art = artFor(b.title);
  return {
    id: b.id,
    title: cleanTitle(b.title),
    subtitle: [b.dateLabel, b.location].filter(Boolean).join(' · '),
    imageUri: '',
    fallbackImage: PHOTO[art],
    initials: initialsOf(b.title),
    color: colorFor(b.id),
    searchText: [b.title, b.ref, b.location, b.organizerName, b.factsLine].join(
      ' ',
    ),
    facets: { occasion: OCCASION_LABEL[art] ?? '' },
    sortBy: { order, days: b.daysToGo >= 0 ? b.daysToGo : undefined },
    open: ({ navigation }) =>
      navigation.navigate('Workspace', {
        bookingId: b.id,
        workspaceName: b.title,
      }),
    booked: b,
  };
}

export function yourEventTile(e: CurrentEventViewModel, order = 0): ListTile {
  const art = artFor(e.occasion);
  const stage = e.stageLabel
    ? e.stageLabel.charAt(0) + e.stageLabel.slice(1).toLowerCase()
    : '';
  return {
    id: `${e.source}-${e.refId}`,
    title: cleanTitle(e.title),
    subtitle: [stage, e.when].filter(Boolean).join(' · '),
    imageUri: '',
    fallbackImage: PHOTO[art],
    initials: initialsOf(e.title),
    color: colorFor(e.refId),
    searchText: [e.title, e.occasion, e.where, e.factsLine, e.stageLabel].join(
      ' ',
    ),
    facets: { occasion: OCCASION_LABEL[art] ?? '', stage },
    sortBy: {
      order,
      days: e.daysToGo == null || e.daysToGo < 0 ? undefined : e.daysToGo,
    },
    open: ({ openEvent }) => openEvent(e),
    event: e,
  };
}

/** The fetched kinds: organizers, packages, popular and nearby events. */
export function useFetchedTiles(kind: ListKind) {
  const load = useCallback(async (): Promise<ListTile[]> => {
    if (kind === 'events' || kind === 'eventsNear') {
      const events = await browseEvents({
        sort: kind === 'events' ? 'popular' : 'soon',
      });
      return events
        .filter(e => e.status === 'published' || e.status === 'sold_out')
        .map(eventTile);
    }
    if (kind === 'organizers' || kind === 'packages') {
      const res = await search({
        q: '',
        occasion: '',
        city: '',
        maxBudget: null,
        kind,
      });
      return kind === 'organizers'
        ? res.organizers.map(organizerTile)
        : res.packages.map(packageTile);
    }
    return [];
  }, [kind]);
  return useAsync(load, [kind]);
}
