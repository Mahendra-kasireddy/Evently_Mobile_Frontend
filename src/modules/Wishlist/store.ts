import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { store as appStore } from '../../store';
import {
  addToWishlist,
  fetchWishlistIds,
  removeFromWishlist,
} from './services';
import type { WishlistIds, WishlistKind } from './types';

/**
 * The wishlist's ids, shared by every heart in the app.
 *
 * One small store rather than per-screen state, so tapping the heart on a
 * Home card fills the same heart on the List screen, the Plan wizard and the
 * Wishlist itself. Loaded once per session and cleared on sign-out.
 * Toggles are optimistic — the heart fills at once — and put back if the
 * server refuses.
 */
interface State {
  ids: WishlistIds;
  status: 'idle' | 'loading' | 'ready' | 'error';
  /** Bumped on every change, so a list screen knows to refetch its cards. */
  version: number;
}

const EMPTY: WishlistIds = { organizers: [], packages: [], events: [] };
let state: State = { ids: EMPTY, status: 'idle', version: 0 };
const listeners = new Set<() => void>();

function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach(l => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = () => state;

/* A new session starts with an empty list, never the last account's. */
let lastToken: string | null = appStore.getState().auth.token;
appStore.subscribe(() => {
  const token = appStore.getState().auth.token;
  if (token === lastToken) return;
  lastToken = token;
  set({ ids: EMPTY, status: 'idle', version: state.version + 1 });
});

let inflight: Promise<void> | null = null;

/** Loads the ids (once; `force` to refresh). Safe to call from anywhere. */
export function loadWishlistIds(force = false): Promise<void> {
  if (!appStore.getState().auth.token) return Promise.resolve();
  if (inflight) return inflight;
  if (!force && state.status === 'ready') return Promise.resolve();
  set({ status: 'loading' });
  inflight = fetchWishlistIds()
    .then(ids => set({ ids, status: 'ready' }))
    .catch(() => set({ status: 'error' }))
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

function withId(kind: WishlistKind, id: string, on: boolean): WishlistIds {
  const list = state.ids[kind].filter(x => x !== id);
  return { ...state.ids, [kind]: on ? [id, ...list] : list };
}

/** Adds or removes one item. Resolves to the new state, or throws. */
export async function toggleWishlist(
  kind: WishlistKind,
  id: string,
): Promise<boolean> {
  const on = !state.ids[kind].includes(id);
  set({ ids: withId(kind, id, on), version: state.version + 1 });
  try {
    await (on ? addToWishlist(kind, id) : removeFromWishlist(kind, id));
    return on;
  } catch (err) {
    set({ ids: withId(kind, id, !on), version: state.version + 1 });
    throw err;
  }
}

export function wishlistHas(kind: WishlistKind, id: string): boolean {
  return state.ids[kind].includes(id);
}

/** For tests: back to an empty, unloaded list. */
export function resetWishlistStore() {
  state = { ids: EMPTY, status: 'idle', version: 0 };
  inflight = null;
  listeners.forEach(l => l());
}

export interface UseWishlist {
  ids: WishlistIds;
  /** True once the ids have come back from the server. */
  loaded: boolean;
  version: number;
  count: number;
  has: (kind: WishlistKind, id: string) => boolean;
  /** Fire-and-forget toggle; a refusal simply puts the heart back. */
  toggle: (kind: WishlistKind, id: string) => void;
}

export function useWishlist(): UseWishlist {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    loadWishlistIds().catch(() => undefined);
  }, []);

  const has = useCallback(
    (kind: WishlistKind, id: string) => snap.ids[kind].includes(id),
    [snap.ids],
  );
  const toggle = useCallback((kind: WishlistKind, id: string) => {
    toggleWishlist(kind, id).catch(() => undefined);
  }, []);

  return {
    ids: snap.ids,
    loaded: snap.status === 'ready',
    version: snap.version,
    count:
      snap.ids.organizers.length +
      snap.ids.packages.length +
      snap.ids.events.length,
    has,
    toggle,
  };
}
