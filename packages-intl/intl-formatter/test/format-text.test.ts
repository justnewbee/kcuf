import {
  describe,
  test,
  expect
} from 'vitest';

import {
  formatText
} from '../src';

describe('formatText(text: string, values?: IntlValues, escapeValues?: boolean): string', () => {
  test('replaces placeholders with values', () => {
    expect(formatText('Hello, {name}!', {
      name: 'World'
    })).toBe('Hello, World!');
    expect(formatText('{a} + {b} = {c}', {
      a: 1,
      b: 2,
      c: 3
    })).toBe('1 + 2 = 3');
  });
  
  test('replaces missing values with empty string', () => {
    expect(formatText('Hello, {name}!', {})).toBe('Hello, !');
    expect(formatText('Hello, {name}!')).toBe('Hello, !');
    expect(formatText('{a}{b}', {
      b: 'B'
    })).toBe('B');
  });
  
  test('keeps escaped placeholders literally', () => {
    expect(formatText('\\{name}', {
      name: 'World'
    })).toBe('{name}');
    expect(formatText('Use \\{name}, e.g. {name}.', {
      name: 'World'
    })).toBe('Use {name}, e.g. World.');
  });
  
  test('escapes string values when escapeValues is true', () => {
    expect(formatText('{v}', {
      v: '<b>&</b>'
    }, true)).toBe('&lt;b&gt;&amp;&lt;/b&gt;');
    expect(formatText('{v}', {
      v: '<b>&</b>'
    }, false)).toBe('<b>&</b>');
    expect(formatText('{v}', {
      v: '<b>'
    })).toBe('<b>');
  });
  
  test('does not escape non-string values', () => {
    expect(formatText('{v}', {
      v: 123
    }, true)).toBe('123');
    expect(formatText('{v}', {
      v: 0
    }, true)).toBe('0');
  });
  
  test('does not mutate the original values when escaping', () => {
    const values = {
      v: '<b>World</b>'
    };
    
    expect(formatText('{v}', values, true)).toBe('&lt;b&gt;World&lt;/b&gt;');
    expect(values).toEqual({
      v: '<b>World</b>'
    });
  });
});
