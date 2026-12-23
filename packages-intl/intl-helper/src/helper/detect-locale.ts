import {
  DEFAULT_LOCALE
} from '../const';

import normalizeLocale from './normalize-locale';

export default function detectLocale(fallbackLocale = DEFAULT_LOCALE): string {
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
  
  return normalizeLocale(locale ?? fallbackLocale);
}
