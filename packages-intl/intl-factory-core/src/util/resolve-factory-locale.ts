import {
  normalizeLocale,
  detectLocale
} from '@kcuf/intl-helper';

import {
  IIntlFactoryOptions,
  TIntlMessagesBase
} from '../types';

export default function resolveFactoryLocale<E extends TIntlMessagesBase = never>(options: IIntlFactoryOptions<E>): string {
  const {
    locale,
    extends: extended
  } = options;
  const possibleLocale = extended?.locale ?? locale;
  
  return possibleLocale ? normalizeLocale(possibleLocale) : detectLocale();
}
