import {
  DEFAULT_LOCALE,
  normalizeLocale
} from '@kcuf/intl-helper';

import {
  TIntlMessagesBase,
  TIntlMessagesMap
} from '../types';

/**
 * 解析并合并目标 locale 与兜底 locale 的 messages
 * 查找顺序：locale → defaultLocale → en-US
 */
export default function resolveFactoryMessages<L extends string, M extends TIntlMessagesBase>(messagesMap: TIntlMessagesMap<L, M>, locale: string, defaultLocale: string): M {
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
  
  return {
    ...defaultMessages,
    ...messages
  } as M;
}
