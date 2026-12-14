import {
  eventTile,
  organizerTile,
  packageTile,
} from '../src/modules/ListScreen/sources';

const nav = () => ({ navigate: jest.fn() } as never as { navigate: jest.Mock });
const ctx = (n: { navigate: jest.Mock }) =>
  ({ navigation: n, openEvent: jest.fn(), showCoupon: jest.fn() } as never);

describe('gallery list tiles', () => {
  it('turns an organizer into a photo tile that opens their profile', () => {
    const t = organizerTile({
      id: 'o1',
      initials: 'MP',
      name: 'Mahi&Planners',
      avatarColor: '#5b3fd1',
      tier: 'Silver',
      rating: 4.62,
      reviews: 3,
      basePrice: 0,
      responseHours: 0,
      bookedThisMonth: 0,
      events: 2,
      tags: [],
      location: 'Hyderabad',
      coverPhoto: { url: 'https://cdn.example.com/c.jpg' },
    });
    expect(t).toMatchObject({
      title: 'Mahi&Planners',
      subtitle: '★ 4.6 · Hyderabad',
      imageUri: 'https://cdn.example.com/c.jpg',
      initials: 'MP',
    });
    const n = nav();
    t.open(ctx(n));
    expect(n.navigate).toHaveBeenCalledWith('Organizer', {
      organizerId: 'o1',
      name: 'Mahi&Planners',
    });
  });

  it('says New for an organizer without ratings, and falls back to initials', () => {
    const t = organizerTile({
      id: 'o2',
      initials: '',
      name: 'Sreeja Events',
      avatarColor: '',
      tier: 'Silver',
      rating: 0,
      reviews: 0,
      basePrice: 0,
      responseHours: 0,
      bookedThisMonth: 0,
      events: 0,
      tags: [],
      location: 'Vizag',
    });
    expect(t.subtitle).toBe('New · Vizag');
    expect(t.imageUri).toBe('');
    expect(t.initials).toBe('SE');
  });

  it('gives a package its price and a bundled photo when none was uploaded', () => {
    const t = packageTile({
      id: 'p1',
      badge: '',
      title: 'Royal wedding',
      guests: '300 guests',
      budget: '₹5L+',
      tags: [],
      bannerNote: '',
      photoUrl: '',
      price: 450000,
      listPrice: 0,
      organizer: null,
      art: 'wedding',
    });
    expect(t.subtitle).toBe('From ₹4,50,000 · 300 guests');
    expect(t.fallbackImage).toBeTruthy();
    const n = nav();
    t.open(ctx(n));
    expect(n.navigate).toHaveBeenCalledWith('Main', {
      screen: 'Plan',
      params: { occasionId: 'wedding' },
    });
  });

  it('opens a public event from its tile', () => {
    const t = eventTile({
      id: 'e1',
      title: 'Sunburn',
      category: 'Music',
      coverUrl: '',
      startDateTime: '2026-12-20T18:00:00Z',
      endDateTime: null,
      timezone: 'Asia/Kolkata',
      venueName: 'Gachibowli',
      city: 'Hyderabad',
      startingPrice: 999,
      soldOut: false,
      status: 'published',
      liveEnabled: false,
      liveState: 'off',
    } as never);
    expect(t.subtitle).toContain('Hyderabad');
    const n = nav();
    t.open(ctx(n));
    expect(n.navigate).toHaveBeenCalledWith('PublicEventDetail', {
      eventId: 'e1',
    });
  });
});

import {
  applyListFilters,
  facetOptions,
  filterCount,
  initialFilters,
} from '../src/modules/ListScreen/filtering';
import {
  LIST_CONFIG,
  couponTile,
  yourEventTile,
} from '../src/modules/ListScreen/sources';

describe('gallery list search, filters and sort', () => {
  const org = (
    id: string,
    name: string,
    city: string,
    rating: number,
    events: number,
  ) =>
    organizerTile({
      id,
      initials: '',
      name,
      avatarColor: '',
      tier: 'Silver',
      rating,
      reviews: 0,
      basePrice: 0,
      responseHours: 0,
      bookedThisMonth: 0,
      events,
      tags: [],
      location: city,
    });
  const tiles = [
    org('a', 'Mahi Planners', 'Hyderabad', 4.2, 10),
    org('b', 'Sreeja Events', 'Vizag', 4.8, 3),
    org('c', 'New Co', 'Hyderabad', 0, 0),
  ];
  const config = LIST_CONFIG.organizers;

  it('searches names and places', () => {
    expect(
      applyListFilters(tiles, 'vizag', config, initialFilters(config)).map(
        t => t.id,
      ),
    ).toEqual(['b']);
  });

  it('filters by a facet and offers only the values present', () => {
    const state = { ...initialFilters(config), facets: { city: 'Hyderabad' } };
    expect(applyListFilters(tiles, '', config, state).map(t => t.id)).toEqual([
      'a',
      'c',
    ]);
    expect(facetOptions(tiles, 'city').map(o => o.key)).toEqual([
      'any',
      'Hyderabad',
      'Vizag',
    ]);
    expect(filterCount(config, state)).toBe(1);
  });

  it('sorts, with a missing value always last', () => {
    expect(
      applyListFilters(tiles, '', config, initialFilters(config)).map(
        t => t.id,
      ),
    ).toEqual(['b', 'a', 'c']);
    const byEvents = { ...initialFilters(config), sort: 'events' };
    expect(
      applyListFilters(tiles, '', config, byEvents).map(t => t.id),
    ).toEqual(['a', 'b', 'c']);
    expect(filterCount(config, byEvents)).toBe(1);
  });

  it('keeps the event and coupon behind their tiles, so they keep their own designs', () => {
    const c = couponTile({
      id: 'k1',
      code: 'SAVE20',
      title: '20% off',
      terms: '',
      valueLabel: '20%',
      valueNote: 'off',
      ctaLabel: 'Use',
      tone: 'accent',
      description: '',
      details: [],
    });
    expect(c.coupon?.code).toBe('SAVE20');
    const e = yourEventTile({
      refId: 'bk1',
      quotationId: null,
      title: 'Housewarming · 2026-11-30',
      occasion: 'Housewarming',
      when: '30 Nov 2026',
      where: 'Kukatpally',
      guests: '100',
      source: 'booking',
      progress: 40,
      daysToGo: 5,
      stage: 'booking_confirmed',
      factsLine: '',
      stageLabel: 'BOOKING CONFIRMED',
      quoteCount: 0,
      spreadLabel: '',
      quotedLabel: '',
      reachLine: '',
      closesLabel: '',
      quoteRows: [],
      awaitingLabel: '',
      ctaLabel: 'Open workspace',
    } as never);
    expect(e.title).toBe('Housewarming');
    expect(e.event?.refId).toBe('bk1');
  });
});
