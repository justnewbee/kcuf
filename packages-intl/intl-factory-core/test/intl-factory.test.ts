import {
  describe,
  test,
  expect,
  vi
} from 'vitest';

import intlFactory from '../src';

describe('intlFactory(messagesMap, locale?, defaultLocale?): IIntlT', () => {
  const messagesMap = {
    'en-US': {
      greeting: 'Hello, {name}!',
      farewell: 'Bye'
    },
    'zh-CN': {
      greeting: '你好，{name}!',
      farewell: '再见'
    },
    'zh-TW': {
      greeting: '哈囉，{name}!',
      farewell: '再見'
    }
  };

  test('formats messages with the default locale', () => {
    const t = intlFactory(messagesMap);

    expect(t('greeting', {
      name: 'World'
    })).toBe('Hello, World!');
    expect(t('farewell')).toBe('Bye');
  });

  test('formats messages with the given locale', () => {
    const t = intlFactory(messagesMap, 'zh-CN');

    expect(t('greeting', {
      name: '世界'
    })).toBe('你好，世界!');
    expect(t('farewell')).toBe('再见');
  });

  test('formats number values', () => {
    const t = intlFactory({
      'en-US': {
        stats: '{count} items'
      }
    });

    expect(t('stats', {
      count: 3
    })).toBe('3 items');
  });

  test('normalizes locale and messages map keys', () => {
    const t = intlFactory({
      en_US: {
        greeting: 'Hello, {name}!'
      },
      zh_CN: {
        greeting: '你好，{name}!'
      }
    }, 'zhCN');

    expect(t('greeting', {
      name: '世界'
    })).toBe('你好，世界!');
  });

  test('prefers the given locale over the default locale', () => {
    const t = intlFactory(messagesMap, 'zh-TW', 'zh-CN');

    expect(t('greeting', {
      name: '世界'
    })).toBe('哈囉，世界!');
    expect(t('farewell')).toBe('再見');
  });

  test('falls back to the given default locale', () => {
    const t = intlFactory(messagesMap, 'fr-FR', 'zh-CN');

    expect(t('greeting', {
      name: '世界'
    })).toBe('你好，世界!');
    expect(t('farewell')).toBe('再见');
  });

  test('falls back to en-US messages when no default locale matches', () => {
    const t = intlFactory(messagesMap, 'fr-FR', 'fr-FR');

    expect(t('greeting', {
      name: 'World'
    })).toBe('Hello, World!');
    expect(t('farewell')).toBe('Bye');
  });

  test('exposes IntlShape members on the returned function', () => {
    const t = intlFactory(messagesMap, 'zh-CN');

    expect(typeof t).toBe('function');
    expect(t.locale).toBe('zh-CN');
    expect(t.defaultLocale).toBe('en-US');
    expect(t.formatNumber(1234.5)).toBe('1,234.5');
    expect(typeof t.formatDate).toBe('function');
  });

  test('does not expose formatMessage or $t', () => {
    const t = intlFactory(messagesMap, 'zh-CN');

    expect('formatMessage' in t).toBe(false);
    expect('$t' in t).toBe(false);
  });

  test('falls back to the key itself when the message does not exist', () => {
    const t = intlFactory(messagesMap, 'zh-CN');
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    expect(t('missing' as never)).toBe('missing');
    expect(errorSpy).toHaveBeenCalled();

    errorSpy.mockRestore();
  });
});
