import {
  DEFAULT_LOCALE
} from '../const';

import normalizeLocale from './normalize-locale';

export default function resolveLocale(locale?: string): string {
  return locale ? normalizeLocale(locale) : DEFAULT_LOCALE;
}
