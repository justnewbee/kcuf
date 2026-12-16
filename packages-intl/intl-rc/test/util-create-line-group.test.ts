import {
  describe,
  test,
  expect
} from 'vitest';

import {
  ETypeLine
} from '../src/enum';
import createLineGroup from '../src/util/create-line-group';

describe('createLineGroup(type, items): ILineGroup', () => {
  test('strips ordered list prefixes', () => {
    expect(createLineGroup(ETypeLine.OL, ['1. one', '  2. two'])).toEqual({
      type: ETypeLine.OL,
      items: [{
        text: 'one'
      }, {
        text: 'two'
      }]
    });
  });

  test('strips unordered list prefixes', () => {
    expect(createLineGroup(ETypeLine.UL, ['* one', '- two'])).toEqual({
      type: ETypeLine.UL,
      items: [{
        text: 'one'
      }, {
        text: 'two'
      }]
    });
  });

  test('drops items for horizontal rules', () => {
    expect(createLineGroup(ETypeLine.HR, ['---'])).toEqual({
      type: ETypeLine.HR,
      items: []
    });
  });

  test('keeps paragraph items unchanged', () => {
    expect(createLineGroup(ETypeLine.P, ['first', '', 'last'])).toEqual({
      type: ETypeLine.P,
      items: [{
        text: 'first'
      }, {
        text: ''
      }, {
        text: 'last'
      }]
    });
  });
});
