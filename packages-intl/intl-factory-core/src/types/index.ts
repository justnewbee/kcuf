import type {
  IntlShape
} from '@formatjs/intl';

export type TMessagesMap<M extends Record<string, string>> = Record<string, M>;

export interface IIntlT<M extends Record<string, string>> extends Omit<IntlShape, 'formatMessage' | '$t'> {
  (key: keyof M): string;
  <V extends object = Record<string, string | number | boolean>>(key: keyof M, values: V): string;
}
