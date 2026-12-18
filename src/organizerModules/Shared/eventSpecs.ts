/**
 * The event specifics a customer adds to a brief — venue, setting, time of
 * day, style — as the organizer reads them. Older briefs have none; every
 * field is '' when the customer skipped it.
 */
export interface EventSpecsDTO {
  venue?: 'booked' | 'need' | 'home' | 'unsure' | '';
  venueName?: string;
  setting?: 'indoor' | 'outdoor' | 'both' | '';
  timeOfDay?: 'morning' | 'afternoon' | 'evening' | 'night' | 'full_day' | '';
  style?: string;
}

const VENUE = {
  booked: 'Venue booked',
  need: 'Needs a venue',
  home: 'At home',
  unsure: 'Venue not decided',
} as const;
const SETTING = {
  indoor: 'Indoor',
  outdoor: 'Outdoor',
  both: 'Indoor & outdoor',
} as const;
const TIME = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Evening',
  night: 'Night',
  full_day: 'Full day',
} as const;

/** One icon line per specific the customer gave, in reading order. */
export function specsFacts(
  specs: EventSpecsDTO | null | undefined,
): Array<{ icon: string; text: string }> {
  if (!specs) return [];
  const venueName =
    specs.venue === 'booked' ? (specs.venueName ?? '').trim() : '';
  const when = [
    specs.setting ? SETTING[specs.setting] : '',
    specs.timeOfDay ? TIME[specs.timeOfDay] : '',
  ]
    .filter(Boolean)
    .join(' · ');
  const style = (specs.style ?? '').trim();
  return [
    specs.venue
      ? {
          icon: 'office-building-marker-outline',
          text: [VENUE[specs.venue], venueName].filter(Boolean).join(' · '),
        }
      : null,
    when ? { icon: 'weather-sunset', text: when } : null,
    style ? { icon: 'palette-outline', text: style } : null,
  ].filter((f): f is { icon: string; text: string } => f !== null);
}
