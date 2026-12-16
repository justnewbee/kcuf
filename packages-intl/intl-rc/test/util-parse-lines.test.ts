import {
  describe,
  test,
  expect
} from 'vitest';

import {
  ETypeLine
} from '../src/enum';
import {
  parseLines
} from '../src/util';

describe('parseLines(arr: string[]): ILineGroup[]', () => {
  test('groups consecutive paragraphs into a single group', () => {
    expect(parseLines(['first', 'second', 'third'])).toEqual([{
      type: ETypeLine.P,
      items: ['first', 'second', 'third']
    }]);
  });
  
  test('splits groups when line types change', () => {
    expect(parseLines([
      'intro',
      '* one',
      '* two',
      'middle',
      '---',
      '1. first',
      '2. second'
    ])).toEqual([{
      type: ETypeLine.P,
      items: ['intro']
    }, {
      type: ETypeLine.UL,
      items: ['one', 'two']
    }, {
      type: ETypeLine.P,
      items: ['middle']
    }, {
      type: ETypeLine.HR,
      items: []
    }, {
      type: ETypeLine.OL,
      items: ['first', 'second']
    }]);
  });
  
  test('keeps empty lines as part of paragraphs', () => {
    expect(parseLines(['first', '', 'last'])).toEqual([{
      type: ETypeLine.P,
      items: ['first', '', 'last']
    }]);
  });
  
  test('handles a single line', () => {
    expect(parseLines([''])).toEqual([{
      type: ETypeLine.P,
      items: ['']
    }]);
  });
});
