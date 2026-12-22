/**
 * @vitest-environment jsdom
 */
import {
  describe,
  expect,
  test
} from 'vitest';

import {
  DATA_ROUTE_NOT,
  DATA_ROUTE_PATH
} from '../src/const';
import {
  condition
} from '../src/util';

function createEl(tagName: 'a' | 'div', attrs: Record<string, string> = {}): HTMLElement {
  const el = document.createElement(tagName);

  Object.entries(attrs).forEach(([
    key,
    value
  ]) => el.setAttribute(key, value));

  return el;
}

describe('condition', () => {
  test('returns url parts for a same-origin relative href on an anchor', () => {
    expect(condition(createEl('a', {
      href: '/foo?a=1#b'
    }), new MouseEvent('click'))).toEqual({
      href: '/foo?a=1#b',
      pathname: '/foo',
      search: '?a=1',
      hash: '#b'
    });
  });

  test('ignores anchors clicked with metaKey', () => {
    expect(condition(createEl('a', {
      href: '/foo'
    }), new MouseEvent('click', {
      metaKey: true
    }))).toBeUndefined();
  });

  test('ignores anchors with download or target attributes', () => {
    const e = new MouseEvent('click');

    expect(condition(createEl('a', {
      href: '/foo',
      download: ''
    }), e)).toBeUndefined();

    expect(condition(createEl('a', {
      href: '/foo',
      target: '_blank'
    }), e)).toBeUndefined();
  });

  test('ignores anchors with DATA_ROUTE_NOT', () => {
    expect(condition(createEl('a', {
      href: '/foo',
      [DATA_ROUTE_NOT]: ''
    }), new MouseEvent('click'))).toBeUndefined();
  });

  test('ignores anchors without href', () => {
    expect(condition(createEl('a'), new MouseEvent('click'))).toBeUndefined();
  });

  test('ignores non-anchors without DATA_ROUTE_PATH', () => {
    expect(condition(createEl('div'), new MouseEvent('click'))).toBeUndefined();

    expect(condition(createEl('div', {
      href: '/foo'
    }), new MouseEvent('click'))).toBeUndefined();
  });

  test('returns url parts for non-anchors with DATA_ROUTE_PATH', () => {
    expect(condition(createEl('div', {
      [DATA_ROUTE_PATH]: '/bar'
    }), new MouseEvent('click'))).toEqual({
      href: '/bar',
      pathname: '/bar',
      search: '',
      hash: ''
    });
  });

  test('does not apply anchor-only ignores to non-anchors', () => {
    expect(condition(createEl('div', {
      [DATA_ROUTE_PATH]: '/bar',
      [DATA_ROUTE_NOT]: '',
      target: '_blank',
      download: ''
    }), new MouseEvent('click'))).toEqual(expect.objectContaining({
      href: '/bar'
    }));
  });

  test('ignores protocol-relative and absolute http(s) urls', () => {
    const e = new MouseEvent('click');

    expect(condition(createEl('div', {
      [DATA_ROUTE_PATH]: '//example.com/x'
    }), e)).toBeUndefined();

    expect(condition(createEl('a', {
      href: 'https://example.com/x'
    }), e)).toBeUndefined();
  });

  test('ignores urls of another protocol', () => {
    expect(condition(createEl('div', {
      [DATA_ROUTE_PATH]: 'other://host/x'
    }), new MouseEvent('click'))).toBeUndefined();
  });

  test('ignores unparseable hrefs', () => {
    expect(condition(createEl('div', {
      [DATA_ROUTE_PATH]: 'other://host:bad-port/x'
    }), new MouseEvent('click'))).toBeUndefined();
  });
});
