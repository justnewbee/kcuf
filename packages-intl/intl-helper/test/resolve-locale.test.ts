import {
  describe,
  test,
  expect
} from 'vitest';

import {
  DEFAULT_LOCALE
} from '../src';
import resolveLocale from '../src/helper/resolve-locale';

describe('resolveLocale(locale?: string): string', () => {
  test('normalizes the provided locale', () => {
    expect(resolveLocale('zh-CN')).toBe('zh-CN');
    expect(resolveLocale('zh_CN')).toBe('zh-CN');
    expect(resolveLocale('zhCN')).toBe('zh-CN');
    expect(resolveLocale('ZH-hant-tw')).toBe('zh-Hant-TW');
  });

  test('falls back to the default locale when locale is missing', () => {
    expect(resolveLocale()).toBe(DEFAULT_LOCALE);
    expect(resolveLocale('')).toBe(DEFAULT_LOCALE);
  });

  test('normalizes invalid locales with the fallback canonicalization', () => {
    expect(resolveLocale('zh_hant_x')).toBe('zh-Hant-x');
    expect(resolveLocale('invalid locale!')).toBe('invalid-locale!');
  });
});
