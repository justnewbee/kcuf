import {
  IntlShape
} from '@formatjs/intl';

export type TIntlMessagesBase = Record<string, string>;

export type TIntlMessagesMap<M extends TIntlMessagesBase> = Record<string, M>;

export type TIntlValues = Record<string, string | number | boolean>;

export interface IIntlCore extends Omit<IntlShape, 'formatMessage' | '$t'> {}

export interface IIntlFn<M extends TIntlMessagesBase> extends IIntlCore {
  (key: keyof M): string;
  <V extends TIntlValues>(key: keyof M, values: V, shouldEscapeValues?: boolean): string;
  /**
   * 获取 key 对应的原始 message 定义（一般用于 Debug）
   */
  getOriginalMessage(key: keyof M): string | undefined;
}
