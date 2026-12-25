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
    const intl = intlFactory(messagesMap);
    
    expect(intl('greeting', {
      name: 'World'
    })).toBe('Hello, World!');
    expect(intl('farewell')).toBe('Bye');
  });
  
  test('formats messages with the given locale', () => {
    const intl = intlFactory(messagesMap, {
      locale: 'zh-CN'
    });
    
    expect(intl('greeting', {
      name: '世界'
    })).toBe('你好，世界!');
    expect(intl('farewell')).toBe('再见');
  });
  
  test('formats number values', () => {
    const intl = intlFactory({
      'en-US': {
        stats: '{count} items'
      }
    });
    
    expect(intl('stats', {
      count: 3
    })).toBe('3 items');
  });
  
  test('normalizes locale and messages map keys', () => {
    const intl = intlFactory({
      en_US: {
        greeting: 'Hello, {name}!'
      },
      zh_CN: {
        greeting: '你好，{name}!'
      }
    }, {
      locale: 'zhCN'
    });
    
    expect(intl('greeting', {
      name: '世界'
    })).toBe('你好，世界!');
  });
  
  test('prefers the given locale over the default locale', () => {
    const intl = intlFactory(messagesMap, {
      locale: 'zh-TW',
      defaultLocale: 'zh-CN'
    });
    
    expect(intl('greeting', {
      name: '世界'
    })).toBe('哈囉，世界!');
    expect(intl('farewell')).toBe('再見');
  });
  
  test('falls back to the given default locale', () => {
    const intl = intlFactory(messagesMap, {
      locale: 'fr-FR',
      defaultLocale: 'zh-CN'
    });
    
    expect(intl('greeting', {
      name: '世界'
    })).toBe('你好，世界!');
    expect(intl('farewell')).toBe('再见');
  });
  
  test('falls back to en-US messages when no default locale matches', () => {
    const intl = intlFactory(messagesMap, {
      locale: 'fr-FR',
      defaultLocale: 'fr-FR'
    });
    
    expect(intl('greeting', {
      name: 'World'
    })).toBe('Hello, World!');
    expect(intl('farewell')).toBe('Bye');
  });
  
  test('exposes IntlShape members on the returned function', () => {
    const intl = intlFactory(messagesMap, {
      locale: 'zh-CN'
    });
    
    expect(typeof intl).toBe('function');
    expect(intl.locale).toBe('zh-CN');
    expect(intl.defaultLocale).toBe('en-US');
    expect(intl.formatNumber(1234.5)).toBe('1,234.5');
    expect(typeof intl.formatDate).toBe('function');
  });
  
  test('does not expose formatMessage or $t', () => {
    const intl = intlFactory(messagesMap, {
      locale: 'zh-CN'
    });
    
    expect('formatMessage' in intl).toBe(false);
    expect('$t' in intl).toBe(false);
  });
  
  test('formats date time with formatDateTime', () => {
    const intl = intlFactory(messagesMap, {
      locale: 'zh-CN'
    });
    const date = new Date(2026, 11, 16, 10, 30, 5);
    
    expect(intl.formatDateTime(date)).toBe('2026/12/16 10:30');
    expect(intl.formatDateTime()).toBe('');
    expect(intl.formatDateTime(0)).toBe('1970/1/1 08:00');
  });
  
  test('formats duration in milliseconds with formatDuration', () => {
    const enIntl = intlFactory(messagesMap);
    const zhIntl = intlFactory(messagesMap, {
      locale: 'zh-CN'
    });
    
    expect(enIntl.formatDuration(0)).toBe('');
    expect(enIntl.formatDuration(999)).toBe('999ms');
    expect(enIntl.formatDuration(1500)).toBe('1s 500ms');
    expect(enIntl.formatDuration(90061000)).toBe('1d 1h 1m 1s');
    expect(zhIntl.formatDuration(90061000)).toBe('1天1小时1分钟1秒');
    expect(enIntl.formatDuration(1500, {
      style: 'long'
    })).toBe('1 second, 500 milliseconds');
  });
  
  test('formats duration parts in milliseconds with formatDurationToParts', () => {
    const intl = intlFactory(messagesMap);
    
    expect(intl.formatDurationToParts(1500)).toEqual([{
      type: 'integer',
      value: '1',
      unit: 'second'
    }, {
      type: 'unit',
      value: 's',
      unit: 'second'
    }, {
      type: 'literal',
      value: ' '
    }, {
      type: 'integer',
      value: '500',
      unit: 'millisecond'
    }, {
      type: 'unit',
      value: 'ms',
      unit: 'millisecond'
    }]);
  });
  
  test('falls back to the key itself when the message does not exist', () => {
    const intl = intlFactory(messagesMap, {
      locale: 'zh-CN'
    });
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    
    expect(intl('missing' as never)).toBe('missing');
    expect(errorSpy).toHaveBeenCalled();
    
    errorSpy.mockRestore();
  });
  
  test('inserts HTML in values verbatim without escaping', () => {
    const intl = intlFactory({
      'en-US': {
        greeting: 'Hello, {name}!'
      }
    });
    
    expect(intl('greeting', {
      name: '<b>World</b>'
    })).toBe('Hello, <b>World</b>!');
    expect(intl('greeting', {
      name: '<script>alert(1)</script>'
    })).toBe('Hello, <script>alert(1)</script>!');
    expect(intl('greeting', {
      name: '<a href="https://example.com/?a=1&b=2">link</a>'
    })).toBe('Hello, <a href="https://example.com/?a=1&b=2">link</a>!');
    expect(intl('greeting', {
      name: '&lt;b&gt; & "quoted"'
    })).toBe('Hello, &lt;b&gt; & "quoted"!');
    expect(intl('greeting', {
      name: '{other}'
    })).toBe('Hello, {other}!');
    expect(intl('greeting', {
      name: '<b>World</b>'
    }, false)).toBe('Hello, <b>World</b>!');
  });
  
  test('escapes HTML in values when shouldEscapeValues is true', () => {
    const intl = intlFactory({
      'en-US': {
        greeting: 'Hello, {name}!',
        stats: '{count} items'
      }
    });
    
    expect(intl('greeting', {
      name: '<b>World</b>'
    }, true)).toBe('Hello, &lt;b&gt;World&lt;/b&gt;!');
    expect(intl('greeting', {
      name: '<script>alert("x")</script>'
    }, true)).toBe('Hello, &lt;script&gt;alert("x")&lt;/script&gt;!');
    expect(intl('greeting', {
      name: 'a & b'
    }, true)).toBe('Hello, a &amp; b!');
    expect(intl('greeting', {
      name: '&lt;b&gt;'
    }, true)).toBe('Hello, &amp;lt;b&amp;gt;!');
    expect(intl('stats', {
      count: 3
    }, true)).toBe('3 items');
  });
  
  test('does not mutate values when escaping', () => {
    const intl = intlFactory({
      'en-US': {
        greeting: 'Hello, {name}!'
      }
    });
    const values = {
      name: '<b>World</b>'
    };
    
    expect(intl('greeting', values, true)).toBe('Hello, &lt;b&gt;World&lt;/b&gt;!');
    expect(values.name).toBe('<b>World</b>');
  });
  
  test('keeps HTML tags in the message as literal text', () => {
    const intl = intlFactory({
      'en-US': {
        greeting: '<b>{name}</b>'
      }
    });
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    
    expect(intl('greeting', {
      name: '<i>World</i>'
    })).toBe('<b><i>World</i></b>');
    expect(errorSpy).not.toHaveBeenCalled();
    
    errorSpy.mockRestore();
  });
});

describe('intlFactory(messagesMap, { extends })', () => {
  test('inherits messages from the extended intl', () => {
    const baseIntl = intlFactory({
      'en-US': {
        greeting: 'Hello, {name}!',
        farewell: 'Bye'
      }
    });
    const extendedIntl = intlFactory({
      'en-US': {
        title: 'Title'
      }
    }, {
      extends: baseIntl
    });
    
    expect(extendedIntl('greeting', {
      name: 'World'
    })).toBe('Hello, World!');
    expect(extendedIntl('farewell')).toBe('Bye');
    expect(extendedIntl('title')).toBe('Title');
  });
  
  test('prefers own messages over the inherited ones', () => {
    const baseIntl = intlFactory({
      'en-US': {
        greeting: 'Hello',
        farewell: 'Bye'
      }
    });
    const extendedIntl = intlFactory({
      'en-US': {
        greeting: 'Hi'
      }
    }, {
      extends: baseIntl
    });
    
    expect(extendedIntl('greeting')).toBe('Hi');
    expect(extendedIntl('farewell')).toBe('Bye');
    expect(extendedIntl.getOriginalMessage('greeting')).toBe('Hi');
    expect(extendedIntl.getOriginalMessage('farewell')).toBe('Bye');
  });
  
  test('prefers own locale messages over the inherited ones', () => {
    const baseIntl = intlFactory({
      'en-US': {
        greeting: 'Hello'
      },
      'zh-CN': {
        greeting: '你好'
      }
    }, {
      locale: 'zh-CN'
    });
    const extendedIntl = intlFactory({
      'en-US': {
        greeting: 'Hello'
      },
      'zh-CN': {
        greeting: '嗨'
      }
    }, {
      locale: 'zh-CN',
      extends: baseIntl
    });
    
    expect(extendedIntl('greeting')).toBe('嗨');
    expect(extendedIntl.getOriginalMessage('greeting')).toBe('嗨');
  });
  
  test('prefers leaf overrides over the middle and base ones', () => {
    const baseIntl = intlFactory({
      'en-US': {
        a: 'Base A',
        b: 'Base B'
      }
    });
    const middleIntl = intlFactory({
      'en-US': {
        a: 'Middle A'
      }
    }, {
      extends: baseIntl
    });
    const leafIntl = intlFactory({
      'en-US': {
        b: 'Leaf B'
      }
    }, {
      extends: middleIntl
    });
    
    expect(leafIntl('a')).toBe('Middle A');
    expect(leafIntl('b')).toBe('Leaf B');
  });
  
  test('resolves inherited messages with the locale of the extended intl', () => {
    const baseIntl = intlFactory({
      'en-US': {
        greeting: 'Hello'
      },
      'zh-CN': {
        greeting: '你好'
      }
    }, {
      locale: 'zh-CN'
    });
    const extendedIntl = intlFactory({
      'en-US': {
        title: 'Title'
      }
    }, {
      locale: 'zh-CN',
      extends: baseIntl
    });
    
    expect(extendedIntl('greeting')).toBe('你好');
    expect(extendedIntl('title')).toBe('Title');
  });
  
  test('supports multi-level extends', () => {
    const baseIntl = intlFactory({
      'en-US': {
        a: 'A'
      }
    });
    const middleIntl = intlFactory({
      'en-US': {
        b: 'B'
      }
    }, {
      extends: baseIntl
    });
    const leafIntl = intlFactory({
      'en-US': {
        c: 'C'
      }
    }, {
      extends: middleIntl
    });
    
    expect(leafIntl('a')).toBe('A');
    expect(leafIntl('b')).toBe('B');
    expect(leafIntl('c')).toBe('C');
  });
  
  test('reads and escapes inherited messages', () => {
    const baseIntl = intlFactory({
      'en-US': {
        greeting: 'Hello, {name}!'
      }
    });
    const extendedIntl = intlFactory({
      'en-US': {
        title: 'Title'
      }
    }, {
      extends: baseIntl
    });
    
    expect(extendedIntl.getOriginalMessage('greeting')).toBe('Hello, {name}!');
    expect(extendedIntl.getOriginalMessage('title')).toBe('Title');
    expect(extendedIntl('greeting', {
      name: '<b>World</b>'
    }, true)).toBe('Hello, &lt;b&gt;World&lt;/b&gt;!');
  });
});
