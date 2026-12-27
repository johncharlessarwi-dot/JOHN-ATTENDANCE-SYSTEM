export type AfamsLocale = 'en' | 'sw';

type TranslationKey =
  | 'language'
  | 'english'
  | 'swahili'
  | 'overview'
  | 'attendance'
  | 'timetable'
  | 'announcements'
  | 'reports'
  | 'people'
  | 'settings'
  | 'signOut'
  | 'loading'
  | 'save'
  | 'cancel'
  | 'close'
  | 'search'
  | 'online'
  | 'offline'
  | 'student'
  | 'lecturer'
  | 'administrator'
  | 'classRepresentative'
  | 'superAdmin'
  | 'welcome'
  | 'smarterCampus'
  | 'makeEvery'
  | 'momentCount'
  | 'attendanceAcademicFocus'
  | 'yourCampus'
  | 'inSync'
  | 'signInInstitution'
  | 'secureSignIn'
  | 'protectedAccess'
  | 'preparingWorkspace';

const messages: Record<AfamsLocale, Record<TranslationKey, string>> = {
  en: {
    language: 'Language',
    english: 'English',
    swahili: 'Kiswahili',
    overview: 'Overview',
    attendance: 'Attendance',
    timetable: 'Timetable',
    announcements: 'Announcements',
    reports: 'Reports',
    people: 'People & roles',
    settings: 'Settings',
    signOut: 'Sign out',
    loading: 'Loading your workspace…',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    search: 'Search',
    online: 'Online',
    offline: 'Offline',
    student: 'Student',
    lecturer: 'Lecturer',
    administrator: 'Administrator',
    classRepresentative: 'Class Representative',
    superAdmin: 'Super Admin',
    welcome: 'Welcome to AFAMS',
    smarterCampus: 'The smarter campus',
    makeEvery: 'Make every',
    momentCount: 'moment count.',
    attendanceAcademicFocus: 'Attendance, academic focus and institutional insight — connected in one secure workspace.',
    yourCampus: 'Your campus,',
    inSync: 'in sync.',
    signInInstitution: 'Sign in with your institution-approved account to continue to your workspace.',
    secureSignIn: 'Secure sign in',
    protectedAccess: 'Protected access · Role-based permissions',
    preparingWorkspace: 'Preparing your academic workspace…',
  },
  sw: {
    language: 'Lugha',
    english: 'Kiingereza',
    swahili: 'Kiswahili',
    overview: 'Muhtasari',
    attendance: 'Mahudhurio',
    timetable: 'Ratiba',
    announcements: 'Matangazo',
    reports: 'Ripoti',
    people: 'Watumiaji na majukumu',
    settings: 'Mipangilio',
    signOut: 'Ondoka',
    loading: 'Inapakia eneo lako la kazi…',
    save: 'Hifadhi',
    cancel: 'Ghairi',
    close: 'Funga',
    search: 'Tafuta',
    online: 'Mtandaoni',
    offline: 'Nje ya mtandao',
    student: 'Mwanafunzi',
    lecturer: 'Mhadhiri',
    administrator: 'Msimamizi',
    classRepresentative: 'Mwakilishi wa darasa',
    superAdmin: 'Msimamizi mkuu',
    welcome: 'Karibu AFAMS',
    smarterCampus: 'Chuo chenye akili zaidi',
    makeEvery: 'Fanya kila',
    momentCount: 'wakati uwe na maana.',
    attendanceAcademicFocus: 'Mahudhurio, umakini wa masomo na taarifa za taasisi — vyote katika eneo moja salama.',
    yourCampus: 'Chuo chako,',
    inSync: 'katika mfumo mmoja.',
    signInInstitution: 'Ingia kwa kutumia akaunti iliyoidhinishwa na taasisi yako ili kuendelea.',
    secureSignIn: 'Ingia kwa usalama',
    protectedAccess: 'Ufikiaji salama · Ruhusa kulingana na majukumu',
    preparingWorkspace: 'Inaandaa eneo lako la masomo…',
  },
};

const STORAGE_KEY = 'afams.locale';

export function getInitialLocale(): AfamsLocale {
  if (typeof window === 'undefined') return 'en';

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'sw') return saved;
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }

  return 'en';
}

export function saveLocale(locale: AfamsLocale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // The selected locale still applies for the current app session.
  }
}

export function translate(locale: AfamsLocale, key: TranslationKey): string {
  return messages[locale][key] ?? messages.en[key] ?? key;
}

export type { TranslationKey };
