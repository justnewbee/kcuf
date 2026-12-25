import {
  DEFAULT_LOCALE,
  resolveLocale
} from '@kcuf/intl-helper';

import {
  IIntlFactoryOptions,
  TIntlMessagesBase
} from '../types';

export default function resolveFactoryDefaultLocale<E extends TIntlMessagesBase = never>(options: IIntlFactoryOptions<E>): string {
  const {
    defaultLocale,
    extends: extended
  } = options;
  const possibleDefaultLocale = extended?.defaultLocale ?? defaultLocale;
  
  return possibleDefaultLocale ? resolveLocale(possibleDefaultLocale) : DEFAULT_LOCALE;
}
