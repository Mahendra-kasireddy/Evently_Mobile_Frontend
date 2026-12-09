import {
  filterCounts,
  groupEvents,
  mapEvent,
  matchesQuery,
  refineCount,
  visibleGroups,
  respondByLabel,
  whenLabel,
} from '../src/organizerModules/Events/utils';
import type { OrganizerBookingDTO } from '../src/organizerModules/Events/types';

const NOW = new Date(2026, 9, 29, 12, 0);
const inDays = (d: number) => new Date(2026, 9, 29 + d, 0, 0).toISOString();
const inHours = (h: number) =>
  new Date(NOW.getTime() + h * 3_600_000).toISOString();

const booking = (
  over: Partial<OrganizerBookingDTO> = {},
): OrganizerBookingDTO => ({
  id: 'b1',
  title: 'Priya & Arjun Wedding',
  occasion: 'Wedding',
  location: 'Hyderabad',
  eventDate: inDays(14),
  daysToGo: 14,
  amount: 450000,
  advanceAmount: 135000,
  paymentStatus: 'advance_paid',
  organizerRespondBy: null,
  status: 'confirmed',
  tasks: [
    { id: 't1', status: 'done' },
    { id: 't2', status: 'todo' },
  ],
  customer: { id: 'c1', name: 'Priya Reddy' },
  ...over,
});

describe('labels', () => {
  it('says when an event is in plain words', () => {
    expect(whenLabel(inDays(0), NOW)).toBe('Today');
    expect(whenLabel(inDays(1), NOW)).toBe('Tomorrow');
    expect(whenLabel(inDays(12), NOW)).toBe('In 12 days');
    expect(whenLabel(inDays(-1), NOW)).toBe('Yesterday');
    expect(whenLabel(inDays(-3), NOW)).toBe('3 days ago');
    expect(whenLabel(undefined, NOW)).toBe('Date to be set');
  });

  it('counts down the time to respond, urgent in the last 12 hours', () => {
    expect(respondByLabel(inHours(30), NOW.getTime())).toEqual({
      text: 'Respond within 30h',
      urgent: false,
    });
    expect(respondByLabel(inHours(5), NOW.getTime())).toEqual({
      text: 'Respond within 5h',
      urgent: true,
    });
    expect(respondByLabel(inHours(72), NOW.getTime())).toEqual({
      text: 'Respond within 3 days',
      urgent: false,
    });
    expect(respondByLabel(inHours(-1), NOW.getTime())).toEqual({
      text: 'Response overdue',
      urgent: true,
    });
    expect(respondByLabel(null, NOW.getTime())).toBeNull();
  });
});

describe('card', () => {
  it('shows date, money, payment and task progress', () => {
    expect(mapEvent(booking(), NOW)).toMatchObject({
      title: 'Priya & Arjun Wedding',
      customerName: 'Priya Reddy',
      when: 'In 14 days',
      status: { label: 'Confirmed', tone: 'green' },
      amount: '₹4,50,000',
      paid: 'Advance paid',
      tasksDone: 1,
      tasksTotal: 2,
      awaiting: false,
      past: false,
    });
  });

  it('flags a booking waiting for the organizer, with its deadline', () => {
    expect(
      mapEvent(
        booking({
          status: 'awaiting_organizer',
          organizerRespondBy: inHours(5),
        }),
        NOW,
      ),
    ).toMatchObject({
      awaiting: true,
      respondBy: 'Respond within 5h',
      respondUrgent: true,
    });
  });
});

describe('grouping', () => {
  const sections = groupEvents(
    [
      booking({ id: 'later', eventDate: inDays(30) }),
      booking({ id: 'soon', eventDate: inDays(2) }),
      booking({ id: 'undated', eventDate: undefined }),
      booking({
        id: 'ask',
        status: 'awaiting_organizer',
        organizerRespondBy: inHours(10),
      }),
      booking({ id: 'done-old', status: 'completed', eventDate: inDays(-40) }),
      booking({ id: 'done-new', status: 'completed', eventDate: inDays(-2) }),
      booking({ id: 'cancelled', status: 'cancelled', eventDate: inDays(5) }),
    ],
    NOW,
  );

  it('puts bookings waiting on the organizer in their own list', () => {
    expect(sections.awaiting.map(i => i.id)).toEqual(['ask']);
  });

  it('orders upcoming soonest first, undated last', () => {
    expect(sections.upcoming.map(i => i.id)).toEqual([
      'soon',
      'later',
      'undated',
    ]);
  });

  it('keeps finished and cancelled events in Past, most recent first', () => {
    expect(sections.past.map(i => i.id)).toEqual([
      'cancelled',
      'done-new',
      'done-old',
    ]);
  });
});

describe('search and chips', () => {
  const sections = groupEvents(
    [
      booking({
        id: 'wed',
        title: 'Priya & Arjun Wedding',
        location: 'Hyderabad',
      }),
      booking({
        id: 'bday',
        title: 'Aarav turns 5',
        occasion: 'Birthday party',
        location: 'Vizag',
        customer: { id: 'c2', name: 'Kiran Rao' },
      }),
      booking({
        id: 'ask',
        status: 'awaiting_organizer',
        organizerRespondBy: inHours(10),
      }),
      booking({ id: 'old', status: 'completed', eventDate: inDays(-5) }),
    ],
    NOW,
  );

  it('picks the card photo from the occasion', () => {
    expect(sections.upcoming.find(i => i.id === 'bday')?.art).toBe('birthday');
    expect(sections.upcoming.find(i => i.id === 'wed')?.art).toBe('wedding');
  });

  it('searches title, customer, place and occasion, ignoring case', () => {
    const bday = sections.upcoming.find(i => i.id === 'bday')!;
    expect(matchesQuery(bday, 'aarav')).toBe(true);
    expect(matchesQuery(bday, 'KIRAN')).toBe(true);
    expect(matchesQuery(bday, 'vizag')).toBe(true);
    expect(matchesQuery(bday, 'birthday')).toBe(true);
    expect(matchesQuery(bday, 'hyderabad')).toBe(false);
    expect(matchesQuery(bday, '   ')).toBe(true);
  });

  it('counts each chip after the search', () => {
    expect(filterCounts(sections, '')).toEqual({
      all: 4,
      awaiting: 1,
      upcoming: 2,
      past: 1,
    });
    expect(filterCounts(sections, 'vizag')).toEqual({
      all: 1,
      awaiting: 0,
      upcoming: 1,
      past: 0,
    });
  });

  it('shows every group under All, needs-you first; upcoming has no heading', () => {
    const groups = visibleGroups(sections, 'all', '');
    expect(groups.map(g => g.key)).toEqual(['awaiting', 'upcoming', 'past']);
    expect(groups.map(g => Boolean(g.title))).toEqual([true, false, true]);
  });

  it('shows one group without a heading under a single chip, and drops empty groups', () => {
    const past = visibleGroups(sections, 'past', '');
    expect(past).toHaveLength(1);
    expect(past[0]).toMatchObject({ key: 'past', title: '' });
    expect(visibleGroups(sections, 'all', 'vizag').map(g => g.key)).toEqual([
      'upcoming',
    ]);
    expect(visibleGroups(sections, 'awaiting', 'nothing-matches')).toEqual([]);
  });
});

describe('filter sheet', () => {
  const sections = groupEvents(
    [
      booking({ id: 'wed-big', amount: 900000 }),
      booking({ id: 'wed-small', amount: 200000, eventDate: inDays(3) }),
      booking({
        id: 'bday',
        occasion: 'Birthday',
        title: 'Aarav turns 5',
        amount: 50000,
      }),
    ],
    NOW,
  );

  it('keeps only the chosen occasion, in the chips too', () => {
    const refine = { occasion: 'birthday' as const, sort: 'date' as const };
    expect(
      visibleGroups(sections, 'all', '', refine)[0].items.map(i => i.id),
    ).toEqual(['bday']);
    expect(filterCounts(sections, '', refine).all).toBe(1);
  });

  it('sorts by amount when asked, by date otherwise', () => {
    const ids = (sort: 'date' | 'amountHigh' | 'amountLow') =>
      visibleGroups(sections, 'upcoming', '', {
        occasion: 'any',
        sort,
      })[0].items.map(i => i.id);
    expect(ids('date')).toEqual(['wed-small', 'wed-big', 'bday']);
    expect(ids('amountHigh')).toEqual(['wed-big', 'wed-small', 'bday']);
    expect(ids('amountLow')).toEqual(['bday', 'wed-small', 'wed-big']);
  });

  it('counts the choices that differ from the default, for the badge', () => {
    expect(refineCount({ occasion: 'any', sort: 'date' })).toBe(0);
    expect(refineCount({ occasion: 'wedding', sort: 'amountLow' })).toBe(2);
  });
});

describe('admin occasion look', () => {
  it('uses the art and photo the server resolved from the metadata', () => {
    const item = mapEvent(
      booking({
        occasion: 'Sangeet Night',
        title: 'Sangeet Night',
        occasionArt: 'anniversary',
        occasionImageUrl: 'https://cdn.example.com/sangeet.jpg',
      }),
      NOW,
    );
    expect(item.art).toBe('anniversary');
    expect(item.photoUri).toBe('https://cdn.example.com/sangeet.jpg');
  });

  it('falls back to the text guess and no photo on an older server', () => {
    const item = mapEvent(
      booking({ occasion: 'Birthday', title: 'Aarav turns 5' }),
      NOW,
    );
    expect(item.art).toBe('birthday');
    expect(item.photoUri).toBe('');
  });

  it('ignores an art the app cannot draw', () => {
    expect(
      mapEvent(
        booking({
          occasionArt: 'confetti',
          occasion: 'Naming ceremony',
          title: 'Baby Anvi',
        }),
        NOW,
      ).art,
    ).toBe('naming');
  });
});
