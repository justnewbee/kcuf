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
  TIntlMessagesMerge,
  IIntlFactoryOptions,
  IIntlFn
} from './types';
import {
  resolveMessages,
  durationFromMilliseconds
} from './util';

/**
 * 创建 intl 方法，该方法类型安全，对 message 的 key 进行类型检查
 *
 * - 泛型变量 L 限定 messagesMap 中 keys 的类型，即限定支持的 locale 有多少个，每个都必须设置
 * - 泛型变量 M 限定 messagesMap 中 values 的类型，即限定每个 locale 的 message key-value 必须一致
 * - 泛型变量 E 限定 extends 中 messages 的类型，用于扩展 M 的类型
 *
 * 以上 L / M / E 在都不写的时候，会自动推导，然如果你希望当前项目支持 en-US + zh-CN + zh-TW + ja-JP，则至少需要提供 M 的类型：
 *
 * ```ts
 * const intl = intlFactory<'en-US' | 'zh-CN' | 'zh-TW' | 'ja-JP', typeof localeEnUs>({
 *   'en-US': localeEnUs,
 *   // 以下，TS 会要求必须提供，且类型和 localeEnUs 一致
 *   'zh-CN': localeZhCn,
 *   'zh-TW': localeZhTw,
 *   'ja-JP': localeJaJp,
 * });
 * ```
 */
export default function intlFactory<L extends string, M extends TIntlMessagesBase = TIntlMessagesBase, E extends TIntlMessagesBase = never>(messagesMap: TIntlMessagesMap<L, M>, {
  locale,
  defaultLocale,
  extends: extended
}: IIntlFactoryOptions<E> = {}): IIntlFn<TIntlMessagesMerge<M, E>> {
  const normalizedLocale = locale ? normalizeLocale(locale) : detectLocale();
  const normalizedDefaultLocale = defaultLocale ? resolveLocale(defaultLocale) : DEFAULT_LOCALE;
  const resolvedMessages = {
    ...extended?.messages,
    ...resolveMessages(messagesMap, normalizedLocale, normalizedDefaultLocale)
  } as TIntlMessagesMerge<M, E>;
  
  const intlCore = createIntl({
    locale: normalizedLocale,
    defaultLocale: normalizedDefaultLocale,
    messages: resolvedMessages
  }, createIntlCache()); // createIntlCache is optional but recommended for it prevents memory leak
  const intl = ((key: keyof TIntlMessagesMerge<M, E>, values?: IntlValues, shouldEscapeValues?: boolean): string => intlCore.formatMessage({
    id: key as string
  }, values && shouldEscapeValues ? escapeIntlValues(values) : values, {
    ignoreTag: true
  })) as IIntlFn<TIntlMessagesMerge<M, E>>;
  
  for (const k in intlCore) {
    if (k === 'formatMessage' || k === '$t') {
      continue;
    }
    
    (intl as unknown as Record<string, unknown>)[k] = intlCore[k as keyof typeof intlCore];
  }
  
  intl.getOriginalMessage = (key: keyof TIntlMessagesMerge<M, E>): string | undefined => resolvedMessages[key];
  
  intl.formatDateTime = value => {
    if (value === undefined || value === null) {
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
