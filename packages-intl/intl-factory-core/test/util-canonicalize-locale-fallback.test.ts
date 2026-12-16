import {
  describe,
  test,
  expect
} from 'vitest';

import canonicalizeLocaleFallback from '../src/util/canonicalize-locale-fallback';

describe('canonicalizeLocaleFallback(locale: string): string', () => {
  test('lowercases the language subtag', () => {
    expect(canonicalizeLocaleFallback('ZH')).toBe('zh');
    expect(canonicalizeLocaleFallback('zh')).toBe('zh');
  });

  test('title-cases the script subtag', () => {
    expect(canonicalizeLocaleFallback('zh-hant')).toBe('zh-Hant');
    expect(canonicalizeLocaleFallback('zh-HANS')).toBe('zh-Hans');
  });

  test('uppercases the region subtag', () => {
    expect(canonicalizeLocaleFallback('zh-tw')).toBe('zh-TW');
    expect(canonicalizeLocaleFallback('es-419')).toBe('es-419');
    expect(canonicalizeLocaleFallback('zh-hant-tw')).toBe('zh-Hant-TW');
  });

  test('lowercases unknown subtags', () => {
    expect(canonicalizeLocaleFallback('zh-CN-x-PRIVATE')).toBe('zh-CN-x-private');
    expect(canonicalizeLocaleFallback('en-US-POSIX')).toBe('en-US-posix');
    expect(canonicalizeLocaleFallback('zh-Hant-TW-AB')).toBe('zh-Hant-TW-ab');
  });

  test('drops empty segments', () => {
    expect(canonicalizeLocaleFallback('zh--CN')).toBe('zh-CN');
    expect(canonicalizeLocaleFallback('zh-CN-')).toBe('zh-CN');
    expect(canonicalizeLocaleFallback('')).toBe('');
  });
});
