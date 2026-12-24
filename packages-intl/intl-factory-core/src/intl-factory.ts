import {
  createIntl,
  createIntlCache
} from '@formatjs/intl';
import {
  IntlValues,
  DEFAULT_LOCALE,
  detectLocale,
  normalizeLocale,
  resolveLocale,
  escapeIntlValues
} from '@kcuf/intl-helper';

import {
  TIntlMessagesBase,
  TIntlMessagesMap,
  IIntlFactoryOptions,
  IIntlFn
} from './types';
import {
  resolveMessages,
  durationFromMilliseconds
} from './util';

export default function intlFactory<M extends TIntlMessagesBase, L extends string = string>(messagesMap: TIntlMessagesMap<M, L>, {
  locale,
  defaultLocale
}: IIntlFactoryOptions = {}): IIntlFn<M> {
  const normalizedLocale = locale ? normalizeLocale(locale) : detectLocale();
  const normalizedDefaultLocale = defaultLocale ? resolveLocale(defaultLocale) : DEFAULT_LOCALE;
  const resolvedMessages = resolveMessages(messagesMap, normalizedLocale, normalizedDefaultLocale);
  
  const intlCore = createIntl({
    locale: normalizedLocale,
    defaultLocale: normalizedDefaultLocale,
    messages: resolvedMessages
  }, createIntlCache()); // createIntlCache is optional but recommended for it prevents memory leak
  
  const intl = ((key: keyof M, values?: IntlValues, shouldEscapeValues?: boolean): string => intlCore.formatMessage({
    id: key as string
  }, values && shouldEscapeValues ? escapeIntlValues(values) : values, {
    ignoreTag: true
  })) as IIntlFn<M>;
  
  for (const k in intlCore) {
    if (k === 'formatMessage' || k === '$t') {
      continue;
    }
    
    (intl as unknown as Record<string, unknown>)[k] = intlCore[k as keyof typeof intlCore];
  }
  
  intl.getOriginalMessage = (key: keyof M): string | undefined => resolvedMessages[key];
  
  intl.formatDateTime = value => {
    if (!value) {
      return '';
    }
    
    return `${intlCore.formatDate(value)} ${intlCore.formatTime(value)}`;
  };
  
  intl.formatDuration = (value, options) => intlCore.formatDuration(durationFromMilliseconds(value), {
    style: 'narrow',
    ...options
  });
  
  intl.formatDurationToParts = (value, options) => intlCore.formatDurationToParts(durationFromMilliseconds(value), {
    style: 'narrow',
    ...options
  });
  
  return intl;
}
