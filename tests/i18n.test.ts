import { describe, expect, it } from 'vitest';
import { getInitialLocale, saveLocale, translate } from '../src/i18n';

describe('AFAMS English and Kiswahili translations', () => {
  it('provides the same navigation keys in both supported languages', () => {
    expect(translate('en', 'attendance')).toBe('Attendance');
    expect(translate('sw', 'attendance')).toBe('Mahudhurio');
    expect(translate('en', 'reports')).toBe('Reports');
    expect(translate('sw', 'reports')).toBe('Ripoti');
  });

  it('translates authentication and loading copy in both languages', () => {
    expect(translate('en', 'secureSignIn')).toBe('Secure sign in');
    expect(translate('sw', 'secureSignIn')).toBe('Ingia kwa usalama');
    expect(translate('sw', 'preparingWorkspace')).toBe('Inaandaa eneo lako la masomo…');
  });

  it('falls back to English as the default locale outside the browser', () => {
    expect(getInitialLocale()).toBe('en');
  });

  it('does not throw when browser storage is unavailable', () => {
    expect(() => saveLocale('sw')).not.toThrow();
  });
});
