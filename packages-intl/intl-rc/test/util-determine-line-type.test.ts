import {
  describe,
  test,
  expect
} from 'vitest';

import {
  ETypeLine
} from '../src/enum';
import determineLineType from '../src/util/determin-line-type';

describe('determineLineType(str: string): ETypeLine', () => {
  test('detects ordered list items', () => {
    expect(determineLineType('1. item')).toBe(ETypeLine.OL);
    expect(determineLineType('  12. item')).toBe(ETypeLine.OL);
    expect(determineLineType('1.')).toBe(ETypeLine.P);
    expect(determineLineType('1.item')).toBe(ETypeLine.P);
  });

  test('detects unordered list items', () => {
    expect(determineLineType('* item')).toBe(ETypeLine.UL);
    expect(determineLineType('- item')).toBe(ETypeLine.UL);
    expect(determineLineType('  * item')).toBe(ETypeLine.UL);
    expect(determineLineType('*item')).toBe(ETypeLine.P);
  });

  test('detects horizontal rules', () => {
    expect(determineLineType('---')).toBe(ETypeLine.HR);
    expect(determineLineType('-----')).toBe(ETypeLine.HR);
    expect(determineLineType('  ---  ')).toBe(ETypeLine.HR);
    expect(determineLineType('--- text')).toBe(ETypeLine.P);
    expect(determineLineType('--')).toBe(ETypeLine.P);
  });

  test('falls back to paragraph for other lines', () => {
    expect(determineLineType('plain text')).toBe(ETypeLine.P);
    expect(determineLineType('')).toBe(ETypeLine.P);
    expect(determineLineType('   ')).toBe(ETypeLine.P);
  });
});
