import type { OuiTone } from '../Shared/ui';
import type { MenuGroupSpec, ProfileAction } from './types';

export const PROFILE_ENDPOINT = '/organizer/profile';
export const PREVIEW_ENDPOINT = '/organizer/profile/preview';
export const SERVICES_CONFIG_ENDPOINT = '/organizer/services-config';
export const SERVICES_SECTION_ENDPOINT = '/organizer/profile/services';
export const PORTFOLIO_SECTION_ENDPOINT = '/organizer/profile/portfolio';
export const LOGOUT_ENDPOINT = '/auth/logoutUser';

/** Upload purposes — must match the backend's UploadPurpose enum. */
export const PURPOSE_PROFILE_IMAGE = 'profileImage';
export const PURPOSE_GALLERY = 'gallery';

/** Limits mirrored from the backend so the form fails fast. */
export const BUSINESS_NAME_MAX = 120;
export const TAGLINE_MAX = 120;
export const BIO_MAX = 4000;
export const GALLERY_MAX = 8;

/** Go-live setup opened at one step. */
export const setupStepPath = (step: string) => `/organizer/setup?step=${step}`;

/** Each menu row's mark tone. Log out is the one red. */
export const ROW_TONE: Record<ProfileAction, OuiTone> = {
  editProfile: 'accent',
  setup: 'accent',
  services: 'blue',
  bank: 'green',
  coupons: 'accent',
  badges: 'amber',
  academy: 'blue',
  subvendors: 'green',
  calendar: 'accent',
  tickets: 'blue',
  notifications: 'amber',
  switchCustomer: 'neutral',
  help: 'neutral',
  signOut: 'red',
};

export const MENU: MenuGroupSpec[] = [
  {
    key: 'business',
    title: 'Your business',
    rows: [
      {
        action: 'editProfile',
        icon: 'store-edit-outline',
        label: 'Edit business profile',
      },
      {
        action: 'setup',
        icon: 'rocket-launch-outline',
        label: 'Go-live setup',
      },
      {
        action: 'services',
        icon: 'tag-multiple-outline',
        label: 'Services & pricing',
      },
      { action: 'bank', icon: 'bank-outline', label: 'Bank details' },
      { action: 'coupons', icon: 'ticket-percent-outline', label: 'Coupons' },
    ],
  },
  {
    key: 'events',
    title: 'Your events',
    rows: [
      {
        action: 'calendar',
        icon: 'calendar-month-outline',
        label: 'Calendar',
      },
      {
        action: 'subvendors',
        icon: 'account-hard-hat',
        label: 'Sub-vendors',
      },
      {
        action: 'tickets',
        icon: 'ticket-confirmation-outline',
        label: 'Tickets & public events',
      },
    ],
  },
  {
    key: 'grow',
    title: 'Grow',
    rows: [
      { action: 'badges', icon: 'medal-outline', label: 'Badges & tiers' },
      { action: 'academy', icon: 'school-outline', label: 'Evently Academy' },
    ],
  },
  {
    key: 'account',
    title: 'Account',
    rows: [
      { action: 'notifications', icon: 'bell-outline', label: 'Notifications' },
      {
        action: 'switchCustomer',
        icon: 'account-switch-outline',
        label: 'Switch to customer app',
      },
      { action: 'help', icon: 'help-circle-outline', label: 'Help & support' },
      { action: 'signOut', icon: 'logout', label: 'Log out' },
    ],
  },
];

export const PROFILE_COPY = {
  title: 'Profile',
  loading: 'Loading your profile…',
  error: 'We couldn’t load your profile.',
  retry: 'Try again',

  live: 'Live',
  notLive: 'Not live yet',
  noRating: 'New',
  rating: 'Rating',
  reviews: 'Reviews',
  events: 'Events',
  changePhoto: 'Change photo',
  photoTitle: 'Profile photo',
  edit: 'Edit',

  workTitle: 'Your work',
  workHint: (n: number, max: number) =>
    `${n}/${max} photos · customers see these first`,
  workAdd: 'Add photo',
  workEmpty:
    'Add photos of your best events — profiles with photos get more enquiries.',
  workPhotoTitle: 'Add a photo of your work',
  removePhotoTitle: 'Remove this photo?',
  removePhotoBody: 'It will no longer show on your profile.',
  remove: 'Remove',
  cancel: 'Cancel',

  switching: 'Opening…',
  switchConfirm: {
    title: 'Switch to the customer app?',
    as: (name: string) => `Continue as ${name}`,
    body: 'This name and photo will be on your customer profile. You can change them any time in Settings.',
    bodyIncomplete:
      'We’ll ask for your name and a photo on the customer side before you start.',
    cancel: 'Cancel',
    confirm: 'Continue',
  },
  signingOut: 'Signing out…',
  uploadFailed: 'We couldn’t upload that photo. Please try another one.',
  removeFailed: 'We couldn’t remove that photo. Please try again.',

  // Edit screen
  editTitle: 'Edit business profile',
  businessName: 'Business name',
  businessNamePh: 'e.g. Sri Lakshmi Events',
  displayName: 'Display name',
  displayNameHint: 'Shown to customers instead of the business name, if set.',
  displayNamePh: 'Optional',
  tagline: 'Tagline',
  taglinePh: 'e.g. Weddings that feel like you',
  about: 'About your business',
  aboutPh: 'What you do, your style, and what makes your events special…',
  services: 'Services you offer',
  servicesHint: 'Tap all that apply.',
  save: 'Save changes',
  saving: 'Saving…',
  saved: 'Saved',
  saveFailed: 'We couldn’t save your changes. Please try again.',
  fixFields: 'Please fix the highlighted fields.',
  businessNameShort: 'Enter at least 2 characters.',
  tooLong: (max: number) => `Keep this under ${max} characters.`,
  count: (n: number, max: number) => `${n}/${max}`,
  discardTitle: 'Discard changes?',
  discardBody: 'You have unsaved changes.',
  discard: 'Discard',
  keepEditing: 'Keep editing',
} as const;
