import resolveLocale from './resolve-locale';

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
