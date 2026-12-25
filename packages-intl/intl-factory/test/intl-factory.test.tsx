/**
 * @vitest-environment jsdom
 */
import {
  afterEach,
  describe,
  expect,
  test,
  vi
} from 'vitest';

import {
  cleanup,
  render
} from '@testing-library/react';
import intlFactoryCore from '@kcuf/intl-factory-core';

import intlFactory from '../src';

const localeEnUs = {
  'hello:world': 'Hello, World!',
  'hello:{user}': 'Hello, {user}!',
  'hello:{user}!html': 'Hello, {user}!',
  'hello:{user}!lines': `Hello,
{user}!`,
  'hello:{user}!html!lines': `Hello,
{user}!`,
  'message!html': 'Text with <strong>bold</strong> and <code>code</code>.',
  'message!lines': `First paragraph.
* Unordered 1
* Unordered 2
---
1. Ordered 1
2. Ordered 2`,
  'message!html!lines': `First <strong>bold</strong> paragraph.
* <em>Unordered</em> 1
1. <em>Ordered</em> 1`,
  'html:without_html': 'I have <code>HTML</code>, but no instruction.',
  'plain:multiline': `Line 1
Line 2`
};
const localeZhCn = {
  'hello:world': '你好，世界！',
  'hello:{user}': '你好，{user}！',
  'hello:{user}!html': '你好，{user}！',
  'hello:{user}!lines': `你好，
{user}！`,
  'hello:{user}!html!lines': `你好，
{user}！`,
  'message!html': '带 <strong>粗体</strong> 和 <code>代码</code> 的文本。',
  'message!lines': `第一段。
* 无序 1
* 无序 2
---
1. 有序 1
2. 有序 2`,
  'message!html!lines': `第一段 <strong>粗体</strong>。
* <em>无序</em> 1
1. <em>有序</em> 1`,
  'html:without_html': '我有 <code>HTML</code>，但没有指令。',
  'plain:multiline': `第一行
第二行`
} satisfies typeof localeEnUs;

const messagesMap = {
  'en-US': localeEnUs,
  'zh-CN': localeZhCn
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('intlFactory(messagesMap, options?): IIntlX', () => {
  test('returns formatted string without instructions', () => {
    const intl = intlFactory(messagesMap);
    
    expect(typeof intl('hello:world')).toBe('string');
    expect(intl('hello:world')).toBe('Hello, World!');
    expect(intl('hello:{user}', {
      user: 'World'
    })).toBe('Hello, World!');
    expect(intl('hello:world', null)).toBe('Hello, World!');
  });
  
  test('does not render HTML in messages or values without the html instruction', () => {
    const intl = intlFactory(messagesMap);
    const text = intl('hello:{user}', {
      user: '<b>World</b>'
    });
    
    expect(text).toBe('Hello, <b>World</b>!');
    
    const {
      container
    } = render(<>{text}</>);
    
    expect(container.querySelector('b')).toBeNull();
    expect(container.textContent).toBe('Hello, <b>World</b>!');
  });
  
  test('uses the given locale and default locale', () => {
    const intlZhCn = intlFactory(messagesMap, {
      locale: 'zh-CN',
      defaultLocale: 'en-US'
    });
    
    expect(intlZhCn('hello:world')).toBe('你好，世界！');
    
    const intlFallback = intlFactory(messagesMap, {
      locale: 'fr-FR',
      defaultLocale: 'zh-CN'
    });
    
    expect(intlFallback('hello:world')).toBe('你好，世界！');
  });
  
  test('renders HTML when the html instruction is in the key', () => {
    const intl = intlFactory(messagesMap);
    const {
      container
    } = render(<>{intl('message!html')}</>);
    const span = container.querySelector('span.kcuf-intl');
    
    expect(span?.innerHTML).toBe('Text with <strong>bold</strong> and <code>code</code>.');
    expect(span?.querySelector('strong')?.textContent).toBe('bold');
    expect(span?.querySelector('code')?.textContent).toBe('code');
  });
  
  test('renders text without tags when the html instruction is in the key', () => {
    const intl = intlFactory(messagesMap);
    const {
      container
    } = render(<>
      {intl('hello:{user}!html', {
        user: 'World'
      })}
    </>);
    
    expect(container.textContent).toBe('Hello, World!');
    expect(container.querySelector('.kcuf-intl')).toBeNull();
  });
  
  test('escapes values before inserting them into HTML messages when shouldEscapeValues is true', () => {
    const intl = intlFactory(messagesMap);
    const {
      container
    } = render(<>
      {intl('hello:{user}!html', {
        user: '<img src="x" onerror="alert(1)">'
      }, {
        shouldEscapeValues: true
      })}
    </>);
    const span = container.querySelector('span.kcuf-intl');
    
    expect(span?.innerHTML).toContain('&lt;img src="x" onerror="alert(1)"&gt;');
    expect(span?.textContent).toBe('Hello, <img src="x" onerror="alert(1)">!');
    expect(container.querySelector('img')).toBeNull();
  });
  
  test('does not escape values before inserting them into HTML messages by default', () => {
    const intl = intlFactory(messagesMap);
    const {
      container
    } = render(<>
      {intl('hello:{user}!html', {
        user: '<img src="x" onerror="alert(1)">'
      })}
    </>);
    const span = container.querySelector('span.kcuf-intl');
    const img = container.querySelector('img');
    
    expect(span?.innerHTML).toBe('Hello, <img src="x">!');
    expect(img).not.toBeNull();
    expect(img?.getAttribute('onerror')).toBeNull();
  });
  
  test('renders HTML tags in messages together with values without formatjs errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const intl = intlFactory({
      'en-US': {
        'hello:{user}!html': 'Hello, <em>{user}</em>!'
      }
    });
    const {
      container
    } = render(<>
      {intl('hello:{user}!html', {
        user: 'World'
      })}
    </>);
    
    expect(container.querySelector('span.kcuf-intl em')?.textContent).toBe('World');
    expect(errorSpy).not.toHaveBeenCalled();
  });
  
  test('renders lines when the lines instruction is in the key', () => {
    const intl = intlFactory(messagesMap);
    const {
      container
    } = render(<>{intl('message!lines')}</>);
    const root = container.querySelector('div.kcuf-intl');
    const paragraphs = container.querySelectorAll('p');
    const unorderedItems = container.querySelectorAll('ul li');
    const orderedItems = container.querySelectorAll('ol li');
    
    expect(root).not.toBeNull();
    expect(paragraphs).toHaveLength(1);
    expect(paragraphs[0]?.textContent).toBe('First paragraph.');
    expect(container.querySelectorAll('hr')).toHaveLength(1);
    expect(unorderedItems).toHaveLength(2);
    expect(unorderedItems[0]?.textContent).toBe('Unordered 1');
    expect(orderedItems).toHaveLength(2);
    expect(orderedItems[1]?.textContent).toBe('Ordered 2');
  });
  
  test('does not render HTML in lines-only messages', () => {
    const intl = intlFactory(messagesMap);
    const {
      container
    } = render(<>
      {intl('hello:{user}!lines', {
        user: '<b>World</b>'
      })}
    </>);
    
    expect(container.querySelector('b')).toBeNull();
    expect(container.textContent).toContain('<b>World</b>');
  });
  
  test('renders HTML and lines together when both instructions are present', () => {
    const intl = intlFactory(messagesMap);
    const {
      container
    } = render(<>{intl('message!html!lines')}</>);
    
    expect(container.querySelector('div.kcuf-intl')).not.toBeNull();
    expect(container.querySelector('p strong')?.textContent).toBe('bold');
    expect(container.querySelector('ul em')?.textContent).toBe('Unordered');
    expect(container.querySelector('ol em')?.textContent).toBe('Ordered');
  });
  
  test('escapes values before inserting them into HTML lines when shouldEscapeValues is true', () => {
    const intl = intlFactory(messagesMap);
    const {
      container
    } = render(<>
      {intl('hello:{user}!html!lines', {
        user: '<i>World</i>'
      }, {
        shouldEscapeValues: true
      })}
    </>);
    const paragraphs = container.querySelectorAll('p');
    
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[1]?.textContent).toBe('<i>World</i>!');
    expect(container.querySelector('i')).toBeNull();
  });
  
  test('supports explicit instructionsOverride', () => {
    const intl = intlFactory(messagesMap);
    const html = render(<>
      {intl('html:without_html', undefined, {
        html: true
      })}
    </>);
    
    expect(html.container.querySelector('span.kcuf-intl code')?.textContent).toBe('HTML');
    cleanup();
    
    const lines = render(<>
      {intl('plain:multiline', undefined, {
        lines: true
      })}
    </>);
    
    expect(lines.container.querySelectorAll('p')).toHaveLength(2);
  });
  
  test('allows instructionsOverride to override instructions in the key', () => {
    const intl = intlFactory(messagesMap);
    const htmlOff = render(<>
      {intl('message!html', undefined, {
        html: false
      })}
    </>);
    
    expect(htmlOff.container.querySelector('strong')).toBeNull();
    expect(htmlOff.container.textContent).toContain('<strong>bold</strong>');
    cleanup();
    
    const linesOff = render(<>
      {intl('message!lines', undefined, {
        lines: false
      })}
    </>);
    
    expect(linesOff.container.querySelector('div.kcuf-intl')).toBeNull();
    expect(linesOff.container.textContent).toContain('\n');
  });
  
  test('supports custom instruction options', () => {
    const intl = intlFactory({
      'en-US': {
        'greeting/raw': 'Hello, <em>World</em>!',
        'greeting/multi': `Line 1
Line 2`
      }
    }, {
      instructionSeparator: '/',
      htmlInstruction: 'raw',
      linesInstruction: 'multi'
    });
    const html = render(<>{intl('greeting/raw')}</>);
    
    expect(html.container.querySelector('span.kcuf-intl em')?.textContent).toBe('World');
    cleanup();
    
    const lines = render(<>{intl('greeting/multi')}</>);
    
    expect(lines.container.querySelectorAll('p')).toHaveLength(2);
  });
  
  test('exposes IntlShape members on the returned function', () => {
    const intl = intlFactory(messagesMap);
    
    expect(typeof intl).toBe('function');
    expect(intl.locale).toBe('en-US');
    expect(intl.defaultLocale).toBe('en-US');
    expect(intl.formatNumber(1234.5)).toBe('1,234.5');
    expect(typeof intl.formatDate).toBe('function');
    expect('formatMessage' in intl).toBe(false);
    expect('$t' in intl).toBe(false);
  });
});

describe('intlFactory(messagesMap, { extends })', () => {
  test('inherits messages and instructions from the extended intl', () => {
    const base = intlFactory(messagesMap);
    const extended = intlFactory({
      'en-US': {
        title: 'Title'
      }
    }, {
      extends: base
    });
    
    expect(extended('title')).toBe('Title');
    expect(extended('hello:{user}', {
      user: 'World'
    })).toBe('Hello, World!');
    
    const {
      container
    } = render(<>{extended('message!html')}</>);
    
    expect(container.querySelector('span.kcuf-intl strong')?.textContent).toBe('bold');
  });
  
  test('prefers own messages over the inherited ones', () => {
    const base = intlFactory({
      'en-US': {
        greeting: 'Hello',
        farewell: 'Bye'
      }
    });
    const extended = intlFactory({
      'en-US': {
        greeting: 'Hi'
      }
    }, {
      extends: base
    });
    
    expect(extended('greeting')).toBe('Hi');
    expect(extended('farewell')).toBe('Bye');
    expect(extended.getOriginalMessage('greeting')).toBe('Hi');
  });
  
  test('prefers own message for instruction keys over the inherited ones', () => {
    const base = intlFactory({
      'en-US': {
        'message!html': 'Text with <strong>base</strong>.',
        'hello:{user}': 'Hello, {user}!'
      }
    });
    const extended = intlFactory({
      'en-US': {
        'message!html': 'Text with <em>child</em>.'
      }
    }, {
      extends: base
    });
    const {
      container
    } = render(<>{extended('message!html')}</>);
    
    expect(container.querySelector('span.kcuf-intl em')?.textContent).toBe('child');
    expect(container.querySelector('strong')).toBeNull();
    expect(extended('hello:{user}', {
      user: 'World'
    })).toBe('Hello, World!');
  });
  
  test('prefers leaf overrides in multi-level extends', () => {
    const base = intlFactory({
      'en-US': {
        a: 'Base A',
        b: 'Base B'
      }
    });
    const middle = intlFactory({
      'en-US': {
        a: 'Middle A'
      }
    }, {
      extends: base
    });
    const leaf = intlFactory({
      'en-US': {
        b: 'Leaf B'
      }
    }, {
      extends: middle
    });
    
    expect(leaf('a')).toBe('Middle A');
    expect(leaf('b')).toBe('Leaf B');
  });
  
  test('supports extending a core intl and multi-level extends', () => {
    const coreBase = intlFactoryCore({
      'en-US': {
        a: 'A'
      }
    });
    const middle = intlFactory({
      'en-US': {
        b: 'B'
      }
    }, {
      extends: coreBase
    });
    const leaf = intlFactory({
      'en-US': {
        c: 'C'
      }
    }, {
      extends: middle
    });
    
    expect(leaf('a')).toBe('A');
    expect(leaf('b')).toBe('B');
    expect(leaf('c')).toBe('C');
  });
});
