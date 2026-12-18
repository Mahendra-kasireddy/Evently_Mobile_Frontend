import type { NavigatorScreenParams } from '@react-navigation/native';
import type { SeeAllKind } from '../modules/Home/constants';

export type MainTabParamList = {
  Home: undefined;
  /**
   * The plan wizard. `organizerId` pre-selects an organizer, so "Request a
   * quote" from a profile lands here with them already chosen and the
   * customer only has to write the brief.
   */
  Plan:
    | {
        occasionId?: string;
        organizerId?: string;
        eventDate?: string;
        /**
         * An existing brief to revise rather than a new one to write. The
         * wizard loads that request, and submitting sends the revision instead
         * of raising a second request — see PlanContainer's edit mode.
         */
        requestId?: string;
        /**
         * Home's quick form, carried into the wizard so nothing is asked
         * twice. The occasion is the label Home shows ("Wedding"); `where` is
         * "Area, City". The customer then adds the details and picks who it
         * goes to — Home itself never sends a brief.
         */
        fromHome?: {
          occasion: string;
          when: string;
          where: string;
          guests: string;
          budget?: string;
        };
      }
    | undefined;
  /**
   * Public events — tickets to somebody else's show. The customer's own
   * bookings live on the root stack as `Bookings`, reached from the menu.
   */
  Events: undefined;
  Chat: undefined;
  /** The customer's bookings — their events and tickets. A tab, and only a tab. */
  BookingsTab: undefined;
  /** The account, and everything reached from it. A tab, and only a tab. */
  ProfileTab: undefined;
};

/**
 * The organizer's tabs — the native organizer app. Each tab is native once its
 * screen is built; until then it shows that page of the web dashboard inside
 * the native shell (see organizerModules/Navigation).
 */
export type OrganizerTabParamList = {
  OrgHome: undefined;
  /** Enquiries and booked events in one tab; `view` picks the side. */
  OrgEvents: { view?: 'enquiries' | 'events' } | undefined;
  /** The organizer's sub-vendors (their team). */
  OrgVendors: undefined;
  OrgEarnings: undefined;
  OrgProfile: undefined;
};

export type JoinRole = 'organizer' | 'subvendor';

export type RootStackParamList = {
  Onboarding: undefined;
  /** First-run fork: planning an event (sign in) or organizing them (register). */
  UseChoice: undefined;
  Login: undefined;
  Join: undefined;
  /**
   * Registering a business: OTP if signed out, then the organizer's review
   * status or the sub-vendor sign-up wizard. See BusinessRegisterScreen.
   */
  BusinessRegister: { role: JoinRole };
  /**
   * A sub-vendor's home: the web dashboard, in place of the customer tabs.
   * Organizers have the native `OrganizerTabs` instead.
   */
  BusinessHome: undefined;
  /** The native organizer app's tabs. */
  OrganizerTabs: NavigatorScreenParams<OrganizerTabParamList> | undefined;
  /**
   * One page of the web organizer dashboard under a native header — for the
   * organizer screens not rebuilt natively yet. `path` is a web path.
   */
  OrganizerWebPage: { path: string; title: string };
  /** The organizer's business profile editor (names, tagline, about, services). */
  OrganizerEditProfile: undefined;
  /** The organizer's tier, the path to the next one, and what it unlocks. */
  OrganizerBadges: undefined;
  /** Evently Academy: training stages, lessons and workshops. */
  OrganizerAcademy: undefined;
  /** The organizer's discount coupons: list, create, enable/disable, usage. */
  OrganizerCoupons: undefined;
  /** The organizer's sub-vendor team: list, invite, remove. */
  OrganizerSubVendors: undefined;
  /** Booked, blocked and free days; block or unblock dates. */
  OrganizerCalendar: undefined;
  /** The go-live checklist, opened at a step ('basic', 'services', 'portfolio', 'verification', 'bank'). */
  OrganizerSetup: { step?: string } | undefined;
  /** Writing, editing or withdrawing the quote for one enquiry. */
  OrganizerQuote: { requestId: string };
  /** One booking's workspace: accept or decline, and the task board. `title` is only for the first render. */
  OrganizerEvent: { bookingId: string; title?: string };
  /** One booking's ideas & planning board, from the organizer's side. */
  OrganizerIdeas: { bookingId: string; title?: string };
  /** The organizer's ticketed public events, and creating a new one. */
  OrganizerPublicEvents: undefined;
  /** One public event's workspace: dashboard, details, tickets, attendees, check-in. */
  OrganizerPublicEvent: { eventId: string; title?: string };
  /** One booking's guest invitation, built by the organizer. */
  OrganizerInvitation: { bookingId: string; title?: string };
  /**
   * Typed with the tab list so a screen can name a tab — `navigate('Main', {
   * screen: 'Plan' })` — from either side of the boundary: from a tab it
   * bubbles up to this navigator, from a pushed stack screen it acts here.
   */
  Main: NavigatorScreenParams<MainTabParamList> | undefined;
  Location: undefined;
  Notification: undefined;
  /*
   * Public events — tickets to somebody else's show, as opposed to the private
   * bookings the rest of this app is about. A separate business flow, so
   * separate screens rather than a mode on the existing ones.
   *
   * The catalogue itself is not here: it is the Events tab, and registering
   * it in both navigators would be one screen with two routes.
   */
  /** The customer's own bookings, and the event tickets they hold. */
  /** `openBooking` lands with the ticket sheet already up. */
  PublicEventDetail: { eventId: string; openBooking?: boolean };
  /** The order summary and the one button that opens the payment. */
  EventCheckout: { eventId: string; ticketTypeId: string; quantity: number };
  /** Shown once the payment is verified and the tickets exist. */
  EventBookingSuccess: {
    eventId: string;
    reference: string;
    ticketIds: string[];
    quantity: number;
    amount: number;
    ticketTypeName: string;
  };
  /** The event's shared gallery: attendees' photos and clips. */
  EventMemories: { eventId: string };
  PublicEventLive: { eventId: string };
  MyTickets: undefined;
  DigitalTicket: { ticketId: string };
  /**
   * One booking's workspace. `workspaceName` is optional and purely cosmetic:
   * it lets the header show the right name during the first load, before the
   * booking itself has arrived.
   */
  Workspace: { bookingId: string; workspaceName?: string };
  /**
   * The guest invitation. With a bookingId it opens that booking's invitation;
   * without one — the Profile entry point — it lists every invitation shared
   * with the customer.
   */
  Invitations: { bookingId?: string; organizerName?: string } | undefined;
  /**
   * The ideas & planning board for one booking. The two names are optional and
   * cosmetic — they let the board address the right people on its first frame,
   * without a second request for what the workspace already knows.
   */
  IdeaBoard: { bookingId: string; organizerName?: string; authorName?: string };
  /**
   * One Home section, in full.
   *
   * Every section on Home is a preview — the events stop at three, the offers
   * are a carousel — and each "See all" opens this with the section it means.
   * Separate from the `Events` tab on purpose: that tab is the customer's
   * bookings and the tools hanging off them, and a draft plan has none of
   * those.
   */
  SeeAll: { kind: SeeAllKind };
  /** The gallery list (two columns of photo tiles) for a Home section. */
  List: {
    kind:
      | 'organizers'
      | 'packages'
      | 'events'
      | 'eventsNear'
      | 'coupons'
      | 'yourEvents'
      | 'occasions'
      | 'bookings';
  };
  /**
   * The two search screens behind Home's "tell us the basics" card.
   *
   * They take no params and return none: the field they edit lives in the
   * store, so a picker does not have to know which screen pushed it.
   */
  OccasionPicker: undefined;
  AreaPicker: undefined;
  /**
   * Everyone the customer is inviting, for one booking's invitation.
   *
   * Takes the booking rather than the invitation: the guest list belongs to
   * the invitation, but every screen that leads here holds a booking id, and
   * the API is keyed the same way.
   *
   * Optional, because Profile has no booking in hand. Without one the screen
   * asks which event first — the same shape as `Invitations`, which lists them
   * when it is opened from Profile and opens one when it is given an id.
   *
   * `title` is the event's own name, shown as the header. Passed rather than
   * fetched so the header is right on the first frame: every screen that opens
   * this already knows the name, and reading it from a request that has not
   * returned yet would flash "Guest list" and then replace it.
   */
  GuestList: { bookingId?: string; title?: string } | undefined;
  /** What the customer has kept for later, from the Home carousel. */
  SavedPackages: undefined;
  /** "See all" from Home's Top Organizers: the full grid. */
  TopOrganizers: undefined;
  /** Organizers, packages and events the customer hearted; opens on `tab`. */
  Wishlist: { tab?: 'organizers' | 'packages' | 'events' } | undefined;
  /**
   * Packages and organizers matching a query. `openFilters` is how the home
   * header's filter button lands with the sheet already up.
   */
  Search: { openFilters?: boolean } | undefined;
  /** Every quote on one request, side by side. */
  /**
   * One request's quotes. `justSent` is the moment straight after sending it
   * from Home: the screen says so rather than opening on "No quotes yet".
   */
  CompareQuotes: { requestId: string; title?: string; justSent?: boolean };
  /**
   * Two quotes on one request, matched line against line.
   *
   * Both quotation ids are route params rather than derived here, so the
   * screen compares exactly the pair the customer chose.
   */
  LineByLine: {
    requestId: string;
    leftId: string;
    rightId: string;
    title?: string;
  };
  /**
   * Paying the advance on an accepted quotation.
   *
   * The quotation is all that is required — the amount is priced server-side
   * from it. `couponCode` is carried through so the discount the customer
   * applied survives the hop, and `organizerId` only enables the "message
   * first" path; neither affects what is charged.
   */
  Payment: { quotationId: string; couponCode?: string; organizerId?: string };
  /**
   * The receipt, after the advance is settled.
   *
   * `inCash` changes what the screen says, not just how it looks: a cash
   * booking is booked with the advance still owed, and telling that customer
   * "Advance paid" would report money as having moved when it has not.
   */
  PaymentSuccess: {
    bookingId: string;
    organizerName?: string;
    inCash?: boolean;
    /** The receipt, from the booking the server just wrote. All optional. */
    ref?: string;
    title?: string;
    location?: string;
    eventDate?: string | null;
    advanceAmount?: number;
    balanceAmount?: number;
    respondBy?: string | null;
  };
  /** One organizer's full profile. `name` is only for the first render. */
  Organizer: { organizerId: string; name?: string };
  /** Everything people have said about that organizer. */
  OrganizerReviews: { organizerId: string; name?: string };
  /** One message thread. `withName` is only for the first render's header. */
  Conversation: { conversationId: string; withName?: string };
  /** Every event's agreed amount, what has been paid and what is still owed. */
  Payments: undefined;
  Settings: undefined;
  /** Name, photo, email and city — opened from Settings and the Profile card. */
  EditProfile: undefined;
  LegalSupport: undefined;
  /** Contact the Evently team — a real message, not a mailto. */
  Contact: undefined;
};
