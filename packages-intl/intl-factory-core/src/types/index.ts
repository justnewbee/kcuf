import {
  IntlShape,
  FormatDurationOptions
} from '@formatjs/intl';
import {
  IntlValues
} from '@kcuf/intl-helper';

export type TIntlMessagesBase = Record<string, string>;

/**
 * Locale 与 Messages 映射，M 限定每个语言包下必须有的 key-value 对，L 限定必须设置哪些语言
 */
export type TIntlMessagesMap<M extends TIntlMessagesBase, L extends string = string> = Record<L, M>;

export interface IIntlFactoryOptions {
  locale?: string;
  defaultLocale?: string;
}

export interface IIntlCore extends Omit<IntlShape, 'formatMessage' | '$t' | 'formatDuration' | 'formatDurationToParts'> {}

export interface IIntlFn<M extends TIntlMessagesBase> extends IIntlCore {
  (key: keyof M): string;
  <V extends IntlValues>(key: keyof M, values: V, shouldEscapeValues?: boolean): string;
  /**
   * 获取 key 对应的原始 message 定义（一般用于 Debug）
   */
  getOriginalMessage(key: keyof M): string | undefined;
  /**
   * 「新增」同时格式化日期与时间
   */
  formatDateTime(value: Parameters<Intl.DateTimeFormat['format']>[0]): string;
  /**
   * 「替换」格式化时长，传入毫秒数
   */
  formatDuration(value: number, options?: FormatDurationOptions): string;
  /**
   * 「替换」格式化时长并返回 Parts，传入毫秒数
   */
  formatDurationToParts(value: number, options?: FormatDurationOptions): ReturnType<IntlShape['formatDurationToParts']>;
}
