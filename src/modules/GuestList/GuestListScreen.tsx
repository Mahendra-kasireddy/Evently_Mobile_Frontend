import { useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppHeader,
  EventlyIcon,
  AppText,
  FadeInUp,
  GradientFill,
  OptionSheet,
  PopIn,
  PressableScale,
  SearchFilterHeader,
} from '../../Components';
import type { GuestGroup, GuestStatus } from './types';
import type { RootStackParamList } from '../../navigation/types';
import { GUEST_ACCENT, GUEST_COPY as COPY, GUEST_NAVY } from './constants';
import { useGuestListContainer } from './container';
import { GuestRow } from './sections/GuestRow';
import { ContactsSheet } from './sections/ContactsSheet';
import { EventPicker } from './sections/EventPicker';
import { GuestSheet } from './sections/GuestSheet';
import { AddFab } from './sections/AddFab';
import { GuestHeader } from './sections/GuestHeader';
import { useContactsImport } from './useContactsImport';
import { emptyStyles as e, styles as s } from './styles';

const ADD_GRADIENT: [string, string] = ['#f47b4d', '#e2477a'];
const CONTACTS_GRADIENT: [string, string] = ['#5b9bff', '#2554b8'];

/** "Housewarming · 2026-11-30" → { name: "Housewarming", date: "Mon, 30 Nov 2026" }. */
function splitTitle(title: string): { name: string; date: string } {
  const m = /^(.*?)\s*[·•|\-–—]\s*(\d{4}-\d{2}-\d{2})\s*$/.exec(title.trim());
  if (!m) return { name: title.trim(), date: '' };
  const at = new Date(`${m[2]}T00:00:00`);
  const date = Number.isNaN(at.getTime())
    ? m[2]
    : at.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
  return { name: m[1], date };
}

type GuestListRouteProp = RouteProp<RootStackParamList, 'GuestList'>;
type GuestListNavigationProp = NativeStackNavigationProp<RootStackParamList>;

/**
 * Everyone the customer is inviting.
 *
 * The list is the invitation's own guest record — the same people the share
 * sheet sends to — so adding somebody here and sending to them later are two
 * halves of one list rather than two lists that drift.
 *
 * Nothing on this screen sends anything. A guest added here has not been
 * invited; the invitation screen is where that happens, which is why the
 * header counts guests and, separately, how many have been sent to.
 */
export function GuestListScreen() {
  const navigation = useNavigation<GuestListNavigationProp>();
  const { params } = useRoute<GuestListRouteProp>();
  const bookingId = params?.bookingId ?? '';

  return bookingId ? (
    <GuestListForBooking
      bookingId={bookingId}
      title={params?.title ?? ''}
      onBack={() => navigation.goBack()}
    />
  ) : (
    <SafeAreaView style={s.container} edges={['top']}>
      <AppHeader title={COPY.title} onBackPress={() => navigation.goBack()} />
      {/*
        Opened from Profile, where there is no event in hand. `push`, not
        `navigate`: navigating to the screen already on top would only swap its
        params, and back from a guest list should land on this chooser.
      */}
      <EventPicker
        onPick={(picked, pickedTitle) =>
          navigation.push('GuestList', {
            bookingId: picked,
            title: pickedTitle,
          })
        }
      />
    </SafeAreaView>
  );
}

/**
 * One event's guest list.
 *
 * Split out so every hook below runs only once a booking is known — a
 * container called with '' would fetch a guest list for no event, and hooks
 * cannot be skipped with an early return.
 */
function GuestListForBooking({
  bookingId,
  title,
  onBack,
}: {
  bookingId: string;
  /** The event's own name. '' falls back to the screen's, never to a guess. */
  title: string;
  onBack: () => void;
}) {
  const c = useGuestListContainer(bookingId);
  const contacts = useContactsImport();
  const [filterOpen, setFilterOpen] = useState(false);
  /* "Housewarming · 2026-11-30" → "Housewarming", and the date on its own
     line under it, written the way people read dates. */
  const { name: eventName, date: eventDate } = splitTitle(title);

  const header = (
    <>
      {/*
        The event's name, because that is what tells one guest list from
        another — a host with three events running would otherwise see three
        identical headers. Falls back to the screen's own name when whoever
        opened it had none to pass.
      */}
      <GuestHeader
        title={eventName || COPY.title}
        subtitle={eventDate || undefined}
        onBack={onBack}
      />
    </>
  );

  if (c.isLoading && c.isEmpty) {
    return (
      <SafeAreaView style={s.container} edges={['top']}>
        {header}
        <View style={s.centered}>
          <ActivityIndicator size="large" color={GUEST_ACCENT} />
          <AppText variant="body" style={s.centeredText}>
            {COPY.loading}
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  if (c.isError && c.isEmpty) {
    return (
      <SafeAreaView style={s.container} edges={['top']}>
        {header}
        <View style={s.centered}>
          <AppText variant="h2" style={s.errorTitle}>
            {COPY.errorTitle}
          </AppText>
          <AppText variant="body" style={s.centeredText}>
            {c.errorMessage ?? ''}
          </AppText>
          <TouchableOpacity
            style={s.retry}
            activeOpacity={0.8}
            onPress={c.refetch}
            accessibilityRole="button"
          >
            <EventlyIcon name="refresh" size={16} color={GUEST_ACCENT} />
            <AppText variant="label" style={s.retryText}>
              {COPY.retry}
            </AppText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  /* Which empty is it — no guests at all, or none under this chip? Telling a
     host with forty guests "No guests yet" because Work is empty is wrong. */
  const activeLabel =
    c.filters.find(option => option.key === c.activeGroup)?.label ?? '';
  const importing = c.isImporting || contacts.isLoading;

  const filterCount = (c.activeGroup ? 1 : 0) + (c.activeStatus ? 1 : 0);

  return (
    <SafeAreaView style={s.container} edges={['top']}>
      {c.isEmpty ? (
        <GuestHeader
          title={eventName || COPY.title}
          subtitle={eventDate || undefined}
          onBack={onBack}
        />
      ) : (
        /* Search and filter live in the header: the icon grows into a
           search bar, and the filter opens the sheet. */
        <SearchFilterHeader
          title={eventName || COPY.title}
          onBack={onBack}
          query={c.query}
          onQuery={c.setQuery}
          placeholder={COPY.searchPlaceholder}
          onFilter={() => setFilterOpen(true)}
          filterCount={filterCount}
        />
      )}

      {c.isEmpty ? (
        /* No guests at all: the two ways in, side by side — not a bare
           sentence above a button. */
        <ScrollView
          contentContainerStyle={s.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={e.wrap}>
            <PopIn>
              <View style={e.art}>
                <EventlyIcon
                  name="account-multiple-plus-outline"
                  size={40}
                  color={GUEST_ACCENT}
                />
              </View>
            </PopIn>
            <AppText variant="h2" style={e.title}>
              {COPY.emptyLead}
            </AppText>
            <AppText variant="body" style={e.body}>
              {COPY.emptyHint}
            </AppText>
            <View style={e.actions}>
              <PressableScale
                style={e.action}
                onPress={contacts.open}
                disabled={importing}
                accessibilityRole="button"
                accessibilityLabel={COPY.fromContacts}
              >
                <View style={e.actionIcon}>
                  <GradientFill
                    colors={CONTACTS_GRADIENT}
                    direction="diagonal"
                  />
                  {importing ? (
                    <ActivityIndicator size="small" color="#ffffff" />
                  ) : (
                    <EventlyIcon
                      name="contacts-outline"
                      size={22}
                      color="#ffffff"
                    />
                  )}
                </View>
                <AppText variant="h3" style={e.actionTitle}>
                  {COPY.emptyContactsTitle}
                </AppText>
                <AppText variant="caption" style={e.actionBody}>
                  {COPY.emptyContactsBody}
                </AppText>
              </PressableScale>
              <PressableScale
                style={e.action}
                onPress={c.openAdd}
                accessibilityRole="button"
                accessibilityLabel={COPY.addGuest}
              >
                <View style={e.actionIcon}>
                  <GradientFill colors={ADD_GRADIENT} direction="diagonal" />
                  <EventlyIcon
                    name="account-plus-outline"
                    size={22}
                    color="#ffffff"
                  />
                </View>
                <AppText variant="h3" style={e.actionTitle}>
                  {COPY.emptyManualTitle}
                </AppText>
                <AppText variant="caption" style={e.actionBody}>
                  {COPY.emptyManualBody}
                </AppText>
              </PressableScale>
            </View>
          </View>
        </ScrollView>
      ) : (
        <>
          <ScrollView
            contentContainerStyle={s.listScroll}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* What the last import or invite did, and what it could not. */}
            {c.notice ? (
              <TouchableOpacity
                style={s.notice}
                activeOpacity={0.8}
                onPress={c.dismissNotice}
                accessibilityRole="button"
                accessibilityLabel={c.notice}
              >
                <EventlyIcon
                  name="information-outline"
                  size={16}
                  color={GUEST_NAVY}
                />
                <AppText variant="bodySmall" style={s.noticeText}>
                  {c.notice}
                </AppText>
              </TouchableOpacity>
            ) : null}

            <View style={s.content}>
              {c.rows.length === 0 ? (
                <AppText variant="body" style={s.noMatch}>
                  {c.query
                    ? COPY.noMatch(c.query)
                    : COPY.emptyGroup(activeLabel)}
                </AppText>
              ) : (
                c.rows.map((guest, i) => (
                  <FadeInUp key={guest.id} delay={Math.min(i, 8) * 30}>
                    <GuestRow
                      guest={guest}
                      onEdit={() => c.openEdit(guest)}
                      onInvite={() => c.invite(guest)}
                      inviting={c.invitingId === guest.id}
                      last={i === c.rows.length - 1}
                    />
                  </FadeInUp>
                ))
              )}
            </View>
          </ScrollView>

          {/* Add a guest — the add sheet also offers the phone's contacts. */}
          <AddFab onPress={c.openAdd} />

          <OptionSheet
            visible={filterOpen}
            title={COPY.filterTitle}
            groups={[
              {
                title: COPY.filterGroup,
                options: c.filters.map(f => ({
                  key: f.key ?? 'everyone',
                  label: `${f.label} (${f.count})`,
                })),
                value: c.activeGroup ?? 'everyone',
                onChange: key =>
                  c.setActiveGroup(
                    key === 'everyone' ? null : (key as GuestGroup),
                  ),
              },
              {
                title: COPY.filterStatus,
                options: [
                  { key: 'all', label: COPY.filterAll },
                  {
                    key: 'new',
                    label: `${COPY.statusNew} (${c.stats.notSent})`,
                  },
                  {
                    key: 'invited',
                    label: `${COPY.statusInvited} (${Math.max(
                      0,
                      c.stats.invited - c.stats.opened,
                    )})`,
                  },
                  {
                    key: 'opened',
                    label: `${COPY.statusOpened} (${c.stats.opened})`,
                  },
                ],
                value: c.activeStatus ?? 'all',
                onChange: key =>
                  c.setActiveStatus(
                    key === 'all' ? null : (key as GuestStatus),
                  ),
              },
            ]}
            resultLabel={`Show ${c.rows.length} ${
              c.rows.length === 1 ? 'guest' : 'guests'
            }`}
            canReset={filterCount > 0}
            onReset={() => {
              c.setActiveGroup(null);
              c.setActiveStatus(null);
            }}
            onClose={() => setFilterOpen(false)}
          />
        </>
      )}

      <ContactsSheet
        candidates={contacts.candidates}
        isSaving={c.isImporting}
        onAdd={guests => {
          contacts.close();
          c.importGuests(guests);
        }}
        onClose={contacts.close}
      />

      <GuestSheet
        visible={c.sheetOpen}
        initial={c.editing}
        isSaving={c.isSaving}
        errorMessage={c.saveError}
        onSave={c.save}
        onClose={c.closeSheet}
        addedName={c.addedName}
        addedTick={c.addedTick}
        onFromContacts={() => {
          c.closeSheet();
          contacts.open();
        }}
        contactsBusy={importing}
      />
    </SafeAreaView>
  );
}

export default GuestListScreen;
