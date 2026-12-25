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
export type TIntlMessagesMap<L extends string, M extends TIntlMessagesBase> = Record<L, M>;

/**
 * 有 extends 时，返回的 intl 可用的 messages 为双方 key 的并集；无 extends（E 为 never）时保持 M 不变
 */
export type TIntlMessagesMerge<M extends TIntlMessagesBase, E extends TIntlMessagesBase = never> = [E] extends [never] ? M : M & E;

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
  formatDateTime(value?: Parameters<Intl.DateTimeFormat['format']>[0] | null): string;
  /**
   * 「替换」格式化时长，传入毫秒数
   */
  formatDuration(value: number, options?: FormatDurationOptions): string;
  /**
   * 「替换」格式化时长并返回 Parts，传入毫秒数
   */
  formatDurationToParts(value: number, options?: FormatDurationOptions): ReturnType<IntlShape['formatDurationToParts']>;
}

export interface IIntlFactoryOptions<E extends TIntlMessagesBase = never> {
  locale?: string;
  defaultLocale?: string;
  /**
   * 继承已有 intl 实例的 messages，相同的 key 以当前 messagesMap 为准
   */
  extends?: IIntlFn<E>;
}
