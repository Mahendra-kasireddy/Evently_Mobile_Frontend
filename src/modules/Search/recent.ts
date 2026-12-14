import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useSyncExternalStore } from 'react';
import { store as appStore } from '../../store';
import type { OrganizerDTO } from '../Home/types';
import type { EventCard } from '../PublicEvents/types';

/**
 * What the customer searched for lately, kept on the phone.
 *
 * The words they typed, and the events and experts they opened from a
 * search. Snapshots of the cards are kept so the section draws at once; a
 * tap opens the live page. Capped, newest first, and wiped on sign-out so
 * a shared phone does not show one account's searches to the next.
 */
const KEY = 'evently.search.recent';
/** The last six searches — enough to come back to, short enough to scan. */
const MAX_TERMS = 6;
const MAX_CARDS = 10;

export interface RecentSearches {
  terms: string[];
  events: EventCard[];
  organizers: OrganizerDTO[];
}

const EMPTY: RecentSearches = { terms: [], events: [], organizers: [] };
let state: RecentSearches = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function set(next: RecentSearches) {
  state = next;
  listeners.forEach(l => l());
  AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => undefined);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
const getSnapshot = () => state;

async function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<RecentSearches>;
    state = {
      terms: Array.isArray(parsed.terms) ? parsed.terms : [],
      events: Array.isArray(parsed.events) ? parsed.events : [],
      organizers: Array.isArray(parsed.organizers) ? parsed.organizers : [],
    };
    listeners.forEach(l => l());
  } catch {
    // Unreadable storage: start empty.
  }
}

let lastToken: string | null = appStore.getState().auth.token;
appStore.subscribe(() => {
  const token = appStore.getState().auth.token;
  if (token === lastToken) return;
  const signedOut = lastToken !== null && token === null;
  lastToken = token;
  if (signedOut) set(EMPTY);
});

const front = <T>(list: T[], item: T, same: (x: T) => boolean, max: number) =>
  [item, ...list.filter(x => !same(x))].slice(0, max);

export function addRecentTerm(term: string) {
  const t = term.trim();
  if (t.length < 2) return;
  const lower = t.toLowerCase();
  set({
    ...state,
    terms: front(state.terms, t, x => x.toLowerCase() === lower, MAX_TERMS),
  });
}

export function removeRecentTerm(term: string) {
  set({ ...state, terms: state.terms.filter(x => x !== term) });
}

export function clearRecentTerms() {
  set({ ...state, terms: [] });
}

export function addRecentEvent(event: EventCard) {
  set({
    ...state,
    events: front(state.events, event, x => x.id === event.id, MAX_CARDS),
  });
}

export function addRecentOrganizer(organizer: OrganizerDTO) {
  set({
    ...state,
    organizers: front(
      state.organizers,
      organizer,
      x => x.id === organizer.id,
      MAX_CARDS,
    ),
  });
}

export function useRecentSearches(): RecentSearches {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  useEffect(() => {
    load().catch(() => undefined);
  }, []);
  return snap;
}
