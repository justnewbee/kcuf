import {
  describe,
  test,
  expect
} from 'vitest';

import {
  escapeIntlValues
} from '../src';

describe('escapeIntlValues(values: TIntlValues): TIntlValues', () => {
  test('escapes &, < and > in string values', () => {
    expect(escapeIntlValues({
      html: '<b>World</b> & friends'
    })).toEqual({
      html: '&lt;b&gt;World&lt;/b&gt; &amp; friends'
    });
  });

  test('escapes & before < and > so entities are escaped too', () => {
    expect(escapeIntlValues({
      entity: '&lt;b&gt;'
    })).toEqual({
      entity: '&amp;lt;b&amp;gt;'
    });
  });

  test('leaves number, boolean and other keys untouched', () => {
    expect(escapeIntlValues({
      count: 3,
      flag: true,
      name: '<i>x</i>'
    })).toEqual({
      count: 3,
      flag: true,
      name: '&lt;i&gt;x&lt;/i&gt;'
    });
  });

  test('does not mutate the original values', () => {
    const values = {
      name: '<b>World</b>'
    };
    const escaped = escapeIntlValues(values);

    expect(escaped).toEqual({
      name: '&lt;b&gt;World&lt;/b&gt;'
    });
    expect(values).toEqual({
      name: '<b>World</b>'
    });
  });
});
