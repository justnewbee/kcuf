import {
  describe,
  test,
  expect
} from 'vitest';

import preprocessLocale from '../src/util/preprocess-locale';

describe('preprocessLocale(locale: string): string', () => {
  test('trims surrounding whitespace', () => {
    expect(preprocessLocale('  zh-CN  ')).toBe('zh-CN');
    expect(preprocessLocale('\tzh-CN\n')).toBe('zh-CN');
  });

  test('replaces underscores and spaces with dashes', () => {
    expect(preprocessLocale('zh_CN')).toBe('zh-CN');
    expect(preprocessLocale('zh CN')).toBe('zh-CN');
    expect(preprocessLocale('zh_Hant_TW')).toBe('zh-Hant-TW');
  });

  test('splits joined lower and upper case letters', () => {
    expect(preprocessLocale('zhCN')).toBe('zh-CN');
    expect(preprocessLocale('zhHantTW')).toBe('zh-Hant-TW');
  });

  test('collapses consecutive dashes', () => {
    expect(preprocessLocale('zh--CN')).toBe('zh-CN');
    expect(preprocessLocale('zh__CN')).toBe('zh-CN');
    expect(preprocessLocale('zh  CN')).toBe('zh-CN');
  });
});
