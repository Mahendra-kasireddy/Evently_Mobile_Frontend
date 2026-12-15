import { useCallback, useMemo, useState } from 'react';
import { Linking } from 'react-native';
import { shareInvitation } from '../Invitation/services';
import { GUEST_COPY as COPY } from './constants';
import { useAddGuest, useAddGuests, useGuests, useUpdateGuest } from './hooks';
import { groupFilters, guestStats, matchesQuery, toRow } from './utils';
import type {
  GroupFilterOption,
  GuestDraft,
  GuestGroup,
  GuestRowViewModel,
  GuestStats,
  GuestStatus,
} from './types';

export interface GuestListContainerResult {
  stats: GuestStats;
  /** Search over the active chip's rows, by name or any spelling of a number. */
  query: string;
  setQuery: (query: string) => void;
  filters: GroupFilterOption[];
  activeGroup: GuestGroup | null;
  setActiveGroup: (group: GuestGroup | null) => void;
  /** Where guests are with the invitation; null is everyone. */
  activeStatus: GuestStatus | null;
  setActiveStatus: (status: GuestStatus | null) => void;
  /** The rows for whichever chip is active. */
  rows: GuestRowViewModel[];
  /** True when the whole list is empty, not just this filter. */
  isEmpty: boolean;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refetch: () => void;

  /** The add/edit sheet. */
  sheetOpen: boolean;
  editing: GuestDraft | null;
  openAdd: () => void;
  openEdit: (row: GuestRowViewModel) => void;
  closeSheet: () => void;
  isSaving: boolean;
  saveError: string | null;
  /** `another`: keep the sheet open for the next guest once this one saves. */
  save: (draft: GuestDraft, another?: boolean) => void;
  /** The last guest saved with "add another", and a tick per save. */
  addedName: string | null;
  addedTick: number;

  /** Importing from the phonebook. */
  isImporting: boolean;
  importGuests: (guests: GuestDraft[]) => void;
  /** What the last import did — cleared when the host acts again. */
  notice: string | null;
  dismissNotice: () => void;

  /** Sends one guest the invitation (WhatsApp hand-off when the server asks). */
  invite: (row: GuestRowViewModel) => void;
  /** The guest whose invite is being sent, or null. */
  invitingId: string | null;
}

/**
 * The guest list.
 *
 * Every write refetches rather than patching the array locally. The server is
 * what normalises a phone number and enforces one guest per number, so the row
 * it hands back can differ from what was typed — "9849011234" comes back as
 * "+91 98490 11234", and a number that already belongs to somebody resolves to
 * them. Patching optimistically would show the host their own typing instead
 * of what was actually saved.
 */
export function useGuestListContainer(
  bookingId: string,
): GuestListContainerResult {
  const { data, loading, error, refetch } = useGuests(bookingId);
  const addCall = useAddGuest();
  const updateCall = useUpdateGuest();
  const bulkCall = useAddGuests();

  const [activeGroup, setActiveGroup] = useState<GuestGroup | null>(null);
  const [activeStatus, setActiveStatus] = useState<GuestStatus | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editing, setEditing] = useState<GuestDraft | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [addedName, setAddedName] = useState<string | null>(null);
  const [addedTick, setAddedTick] = useState(0);

  /* Memoised so every list derived from it is not rebuilt on each render. */
  const guests = useMemo(() => data ?? [], [data]);
  const allRows = useMemo(() => guests.map(toRow), [guests]);

  const rows = useMemo(
    () =>
      allRows
        .filter(row => !activeGroup || row.group === activeGroup)
        .filter(row => !activeStatus || (row.status ?? 'new') === activeStatus)
        .filter(row => matchesQuery(row, query)),
    [allRows, activeGroup, activeStatus, query],
  );

  const openAdd = useCallback(() => {
    setEditingId(null);
    setEditing(null);
    setSaveError(null);
    setNotice(null);
    setAddedName(null);
    setSheetOpen(true);
  }, []);

  const openEdit = useCallback((row: GuestRowViewModel) => {
    setEditingId(row.id);
    setEditing(row.draft);
    setSaveError(null);
    setNotice(null);
    setSheetOpen(true);
  }, []);

  const closeSheet = useCallback(() => {
    setSheetOpen(false);
    setSaveError(null);
    setAddedName(null);
  }, []);

  const save = useCallback(
    (draft: GuestDraft, another = false) => {
      setSaveError(null);
      const run = editingId
        ? updateCall.execute(bookingId, editingId, draft)
        : addCall.execute(bookingId, draft);

      run
        .then(() => {
          if (another && !editingId) {
            // Stay open, cleared, and say who went in.
            setAddedName(draft.name);
            setAddedTick(t => t + 1);
          } else {
            setSheetOpen(false);
            setAddedName(null);
          }
          refetch();
        })
        /*
         * The server's own words, not a generic failure: the message it sends
         * back names who already holds that number, which is the one thing
         * that would let the host fix it.
         */
        .catch((err: { message?: string }) =>
          setSaveError(err?.message ?? null),
        );
    },
    [addCall, bookingId, editingId, refetch, updateCall],
  );

  const importGuests = useCallback(
    (picked: GuestDraft[]) => {
      if (picked.length === 0) return;
      setNotice(null);
      bulkCall
        .execute(bookingId, picked)
        .then(result => {
          /*
           * Both halves are reported. An import that silently dropped four
           * landlines would leave the host believing everybody in their
           * address book had been invited.
           */
          setNotice(
            [
              result.added.length > 0 ? COPY.imported(result.added.length) : '',
              result.skipped.length > 0
                ? COPY.importSkipped(result.skipped.length)
                : '',
            ]
              .filter(Boolean)
              .join(' ') || COPY.importedNone,
          );
          refetch();
        })
        .catch((err: { message?: string }) =>
          setNotice(err?.message ?? COPY.importedNone),
        );
    },
    [bookingId, bulkCall, refetch],
  );

  const [invitingId, setInvitingId] = useState<string | null>(null);
  /*
   * One guest, one tap. The server sends it, or hands back a WhatsApp link
   * for the phone to finish the send — opened straight away. The row's
   * status comes from the refetch, not from guessing here.
   */
  const invite = useCallback(
    (row: GuestRowViewModel) => {
      if (invitingId) return;
      setNotice(null);
      setInvitingId(row.id);
      shareInvitation(bookingId, { guestIds: [row.id], newGuests: [] })
        .then(result => {
          const outcome = result.results?.[0];
          if (outcome?.status === 'handoff' && outcome.handoffUrl) {
            Linking.openURL(outcome.handoffUrl).catch(() => undefined);
          } else if (outcome?.status === 'failed') {
            setNotice(outcome.error || COPY.inviteFailed(row.name));
          }
          refetch();
        })
        .catch((err: { message?: string }) =>
          setNotice(err?.message || COPY.inviteFailed(row.name)),
        )
        .finally(() => setInvitingId(null));
    },
    [bookingId, invitingId, refetch],
  );

  return {
    stats: useMemo(() => guestStats(guests), [guests]),
    query,
    setQuery,
    filters: useMemo(() => groupFilters(guests), [guests]),
    activeGroup,
    setActiveGroup,
    activeStatus,
    setActiveStatus,
    rows,
    isEmpty: allRows.length === 0,
    isLoading: loading,
    isError: error !== null,
    errorMessage: error?.message ?? null,
    refetch,

    sheetOpen,
    editing,
    openAdd,
    openEdit,
    closeSheet,
    isSaving: addCall.loading || updateCall.loading,
    saveError,
    save,
    addedName,
    addedTick,

    isImporting: bulkCall.loading,
    importGuests,
    notice,
    dismissNotice: useCallback(() => setNotice(null), []),
    invite,
    invitingId,
  };
}
