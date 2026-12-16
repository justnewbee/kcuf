import {
  createIntl,
  createIntlCache
} from '@formatjs/intl';

import {
  TIntlMessagesBase,
  TIntlMessagesMap,
  TIntlValues,
  IIntlFn
} from './types';
import {
  DEFAULT_LOCALE
} from './const';
import {
  normalizeLocale,
  escapeValues,
  resolveMessages
} from './util';

export default function intlFactory<M extends TIntlMessagesBase>(messagesMap: TIntlMessagesMap<M>, locale = DEFAULT_LOCALE, defaultLocale = DEFAULT_LOCALE): IIntlFn<M> {
  const normalizedLocale = normalizeLocale(locale);
  const normalizedDefaultLocale = normalizeLocale(defaultLocale);
  const resolvedMessages = resolveMessages(messagesMap, normalizedLocale, normalizedDefaultLocale);
  
  const intlCore = createIntl({
    locale: normalizedLocale,
    defaultLocale: normalizedDefaultLocale,
    messages: resolvedMessages
  }, createIntlCache()); // createIntlCache is optional but recommended for it prevents memory leak
  
  const intl = ((key: keyof M, values?: TIntlValues, shouldEscapeValues?: boolean): string => intlCore.formatMessage({
    id: key as string
  }, values && shouldEscapeValues ? escapeValues(values) : values, {
    ignoreTag: true
  })) as IIntlFn<M>;
  
  for (const k in intlCore) {
    if (k === 'formatMessage' || k === '$t') {
      continue;
    }
    
    (intl as unknown as Record<string, unknown>)[k] = intlCore[k as keyof typeof intlCore];
  }
  
  intl.getOriginalMessage = (key: keyof M): string | undefined => resolvedMessages[key];
  
  return intl;
}
