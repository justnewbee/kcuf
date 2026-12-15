import {
  describe,
  test,
  expect
} from 'vitest';

import {
  normalizeLocale
} from '../src/util';

describe('normalizeLocale(locale: string): string', () => {
  test('canonicalizes valid locales with Intl', () => {
    expect(normalizeLocale('zh-CN')).toBe('zh-CN');
    expect(normalizeLocale('zh_CN')).toBe('zh-CN');
    expect(normalizeLocale('zhCN')).toBe('zh-CN');
    expect(normalizeLocale('ZH-hant-tw')).toBe('zh-Hant-TW');
    expect(normalizeLocale('en-us')).toBe('en-US');
  });

  test('falls back to manual canonicalization for invalid locales', () => {
    expect(normalizeLocale('zh_hant_x')).toBe('zh-Hant-x');
    expect(normalizeLocale('zh_cn_')).toBe('zh-CN');
    expect(normalizeLocale('zh TW x')).toBe('zh-TW-x');
    expect(normalizeLocale('invalid locale!')).toBe('invalid-locale!');
    expect(normalizeLocale('')).toBe('');
  });
});
