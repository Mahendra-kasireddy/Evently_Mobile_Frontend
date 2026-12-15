import { useCallback, useMemo } from 'react';
import {
  useBookingDetail,
  useGuests,
  useIdeaBoard,
  useInvitation,
} from './hooks';
import { mapWorkspace } from './utils';
import type { GuestDTO } from '../GuestList/types';
import type {
  GuestSummary,
  IdeaCounts,
  IdeaDTO,
  InvitationDTO,
  WorkspaceViewModel,
} from './types';

export interface WorkspaceContainerResult {
  workspace: WorkspaceViewModel | null;
  /** Board counts, or null while they are still loading (or failed). */
  ideaCounts: IdeaCounts | null;
  /**
   * The newest thing the organizer put on the board, or null if they have not
   * put anything there yet. The board's own feed is a screen away; this is the
   * one post worth surfacing without going to it.
   */
  latestFromOrganizer: IdeaDTO | null;
  /** null while the invitation is still the organizer's draft. */
  invitation: InvitationDTO | null;
  /** Guests invited, sent to and viewed; null while loading or if it failed. */
  guestSummary: GuestSummary | null;
  /** The guest list itself, for the faces on the card; [] until it loads. */
  guests: GuestDTO[];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refetch: () => void;
}

/** Workspace's business logic: load one booking and shape it for the screen. */
export function useWorkspaceContainer(
  bookingId: string,
): WorkspaceContainerResult {
  const { data, loading, error, refetch } = useBookingDetail(bookingId);

  /*
   * The board and the invitation load alongside the booking rather than
   * blocking it: either can fail or be empty without costing the customer the
   * rest of their workspace, so neither feeds this screen's error state.
   */
  const board = useIdeaBoard(bookingId);
  const invitation = useInvitation(bookingId);
  const guests = useGuests(bookingId);

  const guestSummary = useMemo<GuestSummary | null>(() => {
    if (!guests.data) return null;
    return {
      total: guests.data.length,
      sent: guests.data.filter(g => !!g.lastSharedAt).length,
      viewed: guests.data.filter(g => g.viewed).length,
    };
  }, [guests.data]);

  const workspace = useMemo<WorkspaceViewModel | null>(
    () => (data ? mapWorkspace(data) : null),
    [data],
  );

  /*
   * Newest first by date rather than trusting the feed's order, and the
   * organizer's own posts only — the customer does not need their own idea
   * read back to them on the card they would use to write another.
   */
  const latestFromOrganizer = useMemo<IdeaDTO | null>(() => {
    const mine = (board.data?.items ?? []).filter(
      item => item.authorRole === 'organizer',
    );
    if (mine.length === 0) return null;
    return mine.reduce((newest, item) =>
      Date.parse(item.createdAt) > Date.parse(newest.createdAt) ? item : newest,
    );
  }, [board.data]);

  const refetchAll = useCallback(() => {
    refetch();
    board.refetch();
    invitation.refetch();
    guests.refetch();
  }, [refetch, board, invitation, guests]);

  return {
    workspace,
    ideaCounts: board.data?.counts ?? null,
    latestFromOrganizer,
    invitation: invitation.data ?? null,
    guestSummary,
    guests: guests.data ?? [],
    isLoading: loading,
    isError: error !== null,
    errorMessage: error?.message ?? null,
    refetch: refetchAll,
  };
}
