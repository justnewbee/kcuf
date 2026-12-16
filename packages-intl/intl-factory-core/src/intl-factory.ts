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
  normalizeLocale,
  escapeValues
} from './util';

const DEFAULT_LOCALE = 'en-US';

export default function intlFactory<M extends TIntlMessagesBase>(messagesMap: TIntlMessagesMap<M>, locale = DEFAULT_LOCALE, defaultLocale = DEFAULT_LOCALE): IIntlFn<M> {
  const normalizedLocale = normalizeLocale(locale);
  const normalizedDefaultLocale = normalizeLocale(defaultLocale);
  let defaultMessages: M | undefined;
  let messages: M | undefined;
  
  for (const k in messagesMap) {
    const normalizedKey = normalizeLocale(k);
    
    if (!defaultMessages && normalizedKey === DEFAULT_LOCALE) {
      defaultMessages = messagesMap[k];
    }
    
    if (normalizedKey === normalizedDefaultLocale) {
      defaultMessages = messagesMap[k];
    }
    
    if (normalizedKey === normalizedLocale) {
      messages = messagesMap[k];
      
      break;
    }
  }
  
  const intl = createIntl({
    locale: normalizedLocale,
    defaultLocale: normalizedDefaultLocale,
    messages: {
      ...defaultMessages,
      ...messages
    }
  }, createIntlCache()); // createIntlCache is optional but recommended for it prevents memory leak
  
  const t = ((key: keyof M, values?: TIntlValues, escape?: boolean): string => intl.formatMessage({
    id: key as string
  }, values && escape ? escapeValues(values) : values, {
    ignoreTag: true
  })) as IIntlFn<M>;
  
  for (const k in intl) {
    if (k === 'formatMessage' || k === '$t') {
      continue;
    }
    
    (t as unknown as Record<string, unknown>)[k] = intl[k as keyof typeof intl];
  }
  
  return t;
}
