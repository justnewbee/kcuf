import resolveLocale from './resolve-locale';

/**
 * Detect locale from current environment, if no locale detected, fallback to `fallbackLocale` if provided,
 * otherwise fallback to `en-US`.
 */
export default function detectLocale(fallbackLocale?: string): string {
  let locale;
  
  if (typeof navigator !== 'undefined') { // node ≥21.2.0
    locale = navigator.language;
  } else {
    try {
      locale = Intl.DateTimeFormat().resolvedOptions().locale;
    } catch {
      // ignore
    }
  }
  
  locale ||= fallbackLocale;
  
  return resolveLocale(locale);
}
