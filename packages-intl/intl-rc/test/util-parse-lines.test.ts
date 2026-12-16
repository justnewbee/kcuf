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
      items: [{
        text: 'first'
      }, {
        text: 'second'
      }, {
        text: 'third'
      }]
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
      items: [{
        text: 'intro'
      }]
    }, {
      type: ETypeLine.UL,
      items: [{
        text: 'one'
      }, {
        text: 'two'
      }]
    }, {
      type: ETypeLine.P,
      items: [{
        text: 'middle'
      }]
    }, {
      type: ETypeLine.HR,
      items: []
    }, {
      type: ETypeLine.OL,
      items: [{
        text: 'first'
      }, {
        text: 'second'
      }]
    }]);
  });
  
  test('keeps empty lines as part of paragraphs', () => {
    expect(parseLines(['first', '', 'last'])).toEqual([{
      type: ETypeLine.P,
      items: [{
        text: 'first'
      }, {
        text: ''
      }, {
        text: 'last'
      }]
    }]);
  });
  
  test('handles a single line', () => {
    expect(parseLines([''])).toEqual([{
      type: ETypeLine.P,
      items: [{
        text: ''
      }]
    }]);
  });
  
  test('nests indented list items under their parent item', () => {
    expect(parseLines([
      '* one',
      '  * one-a',
      '  * one-b',
      '* two'
    ])).toEqual([{
      type: ETypeLine.UL,
      items: [{
        text: 'one',
        children: [{
          type: ETypeLine.UL,
          items: [{
            text: 'one-a'
          }, {
            text: 'one-b'
          }]
        }]
      }, {
        text: 'two'
      }]
    }]);
  });
  
  test('supports multi-level mixed ordered and unordered lists', () => {
    expect(parseLines([
      '1. first',
      '   * nested ul',
      '     1. nested ol a',
      '     2. nested ol b',
      '   * nested ul 2',
      '2. second'
    ])).toEqual([{
      type: ETypeLine.OL,
      items: [{
        text: 'first',
        children: [{
          type: ETypeLine.UL,
          items: [{
            text: 'nested ul',
            children: [{
              type: ETypeLine.OL,
              items: [{
                text: 'nested ol a'
              }, {
                text: 'nested ol b'
              }]
            }]
          }, {
            text: 'nested ul 2'
          }]
        }]
      }, {
        text: 'second'
      }]
    }]);
  });
  
  test('splits sibling list groups when list type changes at the same indentation', () => {
    expect(parseLines([
      '* one',
      '1. two',
      '   * nested one',
      '   1. nested two'
    ])).toEqual([{
      type: ETypeLine.UL,
      items: [{
        text: 'one'
      }]
    }, {
      type: ETypeLine.OL,
      items: [{
        text: 'two',
        children: [{
          type: ETypeLine.UL,
          items: [{
            text: 'nested one'
          }]
        }, {
          type: ETypeLine.OL,
          items: [{
            text: 'nested two'
          }]
        }]
      }]
    }]);
  });
  
  test('ends list nesting when paragraph lines appear', () => {
    expect(parseLines([
      '* one',
      '  * nested',
      'middle',
      '  * top-level again'
    ])).toEqual([{
      type: ETypeLine.UL,
      items: [{
        text: 'one',
        children: [{
          type: ETypeLine.UL,
          items: [{
            text: 'nested'
          }]
        }]
      }]
    }, {
      type: ETypeLine.P,
      items: [{
        text: 'middle'
      }]
    }, {
      type: ETypeLine.UL,
      items: [{
        text: 'top-level again'
      }]
    }]);
  });
});
