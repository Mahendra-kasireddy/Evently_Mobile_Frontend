import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { AppText, EventlyTextInput } from '../../../Components';
import { PLAN_TEXT_MUTED, SPEC_LABELS, STYLE_SUGGESTIONS } from '../constants';
import { specsStyles as s } from '../styles';
import type {
  EventSetting,
  EventSpecs,
  TimeOfDay,
  VenueStatus,
} from '../types';

/** One row of choice chips; the chosen chip shows by its border. */
function Chips<K extends string>({
  options,
  value,
  onPick,
}: {
  options: Array<{ key: K; label: string }>;
  value: string;
  onPick: (key: K) => void;
}) {
  return (
    <View style={s.chips}>
      {options.map(o => {
        const on = o.key === value;
        return (
          <Pressable
            key={o.key}
            style={[s.chip, on && s.chipOn]}
            onPress={() => onPick(o.key)}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            accessibilityLabel={o.label}
          >
            <AppText
              variant="bodySmall"
              style={[s.chipText, on && s.chipTextOn]}
            >
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

function Group({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <View style={s.group}>
      <AppText variant="bodySmall" style={s.groupTitle}>
        {title}
      </AppText>
      {children}
    </View>
  );
}

const entries = <K extends string>(labels: Record<K, string>) =>
  (Object.keys(labels) as K[]).map(key => ({ key, label: labels[key] }));

const VENUES = entries<VenueStatus>(SPEC_LABELS.venue);
const SETTINGS = entries<EventSetting>(SPEC_LABELS.setting);
const TIMES = entries<TimeOfDay>(SPEC_LABELS.timeOfDay);
const STYLES = STYLE_SUGGESTIONS.map(label => ({ key: label, label }));

/**
 * What an organizer needs to price the event beyond date, place and
 * headcount: is there a venue yet (and which), indoor or outdoor, what time
 * of day, and the style. All optional, all taps — the venue name and a style
 * of their own are the only typing.
 */
export function EventSpecsForm({
  specs,
  onSet,
}: {
  specs: EventSpecs;
  onSet: <K extends keyof EventSpecs>(key: K, value: EventSpecs[K]) => void;
}) {
  const customStyle =
    specs.style !== '' && !STYLE_SUGGESTIONS.includes(specs.style);
  return (
    <View style={s.section}>
      <AppText variant="h3" style={s.title}>
        About the event
      </AppText>
      <AppText variant="caption" style={s.subtitle}>
        Optional — but it gets you sharper quotes.
      </AppText>

      <Group title="Venue">
        <Chips
          options={VENUES}
          value={specs.venue}
          onPick={k => onSet('venue', k)}
        />
        {specs.venue === 'booked' ? (
          <EventlyTextInput
            style={s.input}
            value={specs.venueName}
            placeholder="Venue name"
            placeholderTextColor={PLAN_TEXT_MUTED}
            maxLength={120}
            onChangeText={text => onSet('venueName', text)}
            accessibilityLabel="Venue name"
          />
        ) : null}
      </Group>

      <Group title="Setting">
        <Chips
          options={SETTINGS}
          value={specs.setting}
          onPick={k => onSet('setting', k)}
        />
      </Group>

      <Group title="Time of day">
        <Chips
          options={TIMES}
          value={specs.timeOfDay}
          onPick={k => onSet('timeOfDay', k)}
        />
      </Group>

      <Group title="Style">
        <Chips
          options={STYLES}
          value={specs.style}
          onPick={k => onSet('style', specs.style === k ? '' : k)}
        />
        <EventlyTextInput
          style={s.input}
          value={customStyle ? specs.style : ''}
          placeholder="Or describe your own theme"
          placeholderTextColor={PLAN_TEXT_MUTED}
          maxLength={60}
          onChangeText={text => onSet('style', text)}
          accessibilityLabel="Your own style or theme"
        />
      </Group>
    </View>
  );
}

export default EventSpecsForm;
