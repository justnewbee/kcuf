import {
  DEFAULT_LOCALE
} from '../const';

import normalizeLocale from './normalize-locale';

/**
 * Normalize or fallback to 'en-US' if not provided.
 */
export default function resolveLocale(locale?: string): string {
  return locale ? normalizeLocale(locale) : DEFAULT_LOCALE;
}
