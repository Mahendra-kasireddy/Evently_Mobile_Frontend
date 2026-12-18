import {
  cleanSpecs,
  draftToUpsert,
  EMPTY_SPECS,
  entryFromHome,
  hasSpecs,
  specsFrom,
} from '../src/modules/Plan/utils';
import type { PlanDraft } from '../src/modules/Plan/types';

const occasions = [
  { id: 'wedding', label: 'Wedding' },
  { id: 'naming', label: 'Naming Ceremony' },
];

describe('Home → Plan hand-off', () => {
  it('matches the occasion label and splits "Area, City"', () => {
    expect(
      entryFromHome(
        {
          occasion: 'Naming Ceremony',
          when: '2026-12-24T00:00:00.000Z',
          where: 'Gachibowli, Hyderabad',
          guests: '100',
          budget: '2-5L',
        },
        occasions,
      ),
    ).toEqual({
      occasionId: 'naming',
      eventDate: '2026-12-24',
      guests: '100',
      budget: '2-5L',
      city: 'Hyderabad',
      area: 'Gachibowli',
    });
  });

  it('takes a bare city and leaves an unknown occasion unset', () => {
    const entry = entryFromHome(
      { occasion: 'Space launch', when: 'soon', where: 'Pune', guests: '' },
      occasions,
    );
    expect(entry.occasionId).toBeUndefined();
    expect(entry.eventDate).toBeUndefined();
    expect(entry).toMatchObject({ city: 'Pune', area: '' });
  });
});

describe('event specs', () => {
  it('reads older plans with no specs as empty', () => {
    expect(specsFrom(undefined)).toEqual(EMPTY_SPECS);
    expect(hasSpecs(EMPTY_SPECS)).toBe(false);
  });

  it('drops a venue name unless the venue is booked, and trims', () => {
    expect(
      cleanSpecs({
        ...EMPTY_SPECS,
        venue: 'need',
        venueName: 'Taj',
        style: ' Boho ',
      }),
    ).toMatchObject({ venueName: '', style: 'Boho' });
  });

  it('saves the specs with the draft', () => {
    const draft = {
      occasionId: 'wedding',
      eventDate: '',
      city: '',
      area: '',
      guests: '',
      budget: '',
      ideas: '',
      categories: [],
      selectedOrganizerIds: [],
      specs: { ...EMPTY_SPECS, setting: 'outdoor', timeOfDay: 'evening' },
      step: 0,
    } as PlanDraft;
    expect(draftToUpsert(draft).specs).toMatchObject({
      setting: 'outdoor',
      timeOfDay: 'evening',
    });
  });
});
