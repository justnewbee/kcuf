export type TMessagesMap<M extends Record<string, string>> = Record<string, M>;

export type TIntlT<M extends Record<string, string>> = (key: keyof M, values?: Record<string, string | number | boolean>) => string;
