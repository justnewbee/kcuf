import {
  describe,
  test,
  expect,
  vi,
  afterEach
} from 'vitest';

import {
  detectLocale
} from '../src';

describe('detectLocale(fallbackLocale?: string): string', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
  
  test('uses navigator.language when navigator is available', () => {
    vi.stubGlobal('navigator', {
      language: 'zh-CN'
    });
    
    expect(detectLocale()).toBe('zh-CN');
  });
  
  test('normalizes navigator.language', () => {
    vi.stubGlobal('navigator', {
      language: 'ZH_cn'
    });
    
    expect(detectLocale()).toBe('zh-CN');
  });
  
  test('uses the fallback locale when navigator.language is missing', () => {
    vi.stubGlobal('navigator', {});
    
    expect(detectLocale()).toBe('en-US');
    expect(detectLocale('ZH_cn')).toBe('zh-CN');
  });
  
  test('uses the Intl default locale when navigator is unavailable', () => {
    vi.stubGlobal('navigator', undefined);
    vi.spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions').mockReturnValue({
      locale: 'fr-FR'
    } as Intl.ResolvedDateTimeFormatOptions);
    
    expect(detectLocale()).toBe('fr-FR');
  });
  
  test('normalizes the Intl default locale', () => {
    vi.stubGlobal('navigator', undefined);
    vi.spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions').mockReturnValue({
      locale: 'zh_hant_tw'
    } as Intl.ResolvedDateTimeFormatOptions);
    
    expect(detectLocale()).toBe('zh-Hant-TW');
  });
  
  test('uses the fallback locale when reading the Intl default locale fails', () => {
    vi.stubGlobal('navigator', undefined);
    vi.spyOn(Intl, 'DateTimeFormat').mockImplementation(() => {
      throw new Error('Intl is unavailable');
    });
    
    expect(detectLocale()).toBe('en-US');
    expect(detectLocale('ZH_cn')).toBe('zh-CN');
  });
});
