import {
  describe,
  test,
  expect
} from 'vitest';

import {
  formatPercentage
} from '../src';

describe('formatPercentage(percentage: number, precision?: number): string', () => {
  test('formats percentages with default precision', () => {
    expect(formatPercentage(12)).toBe('12%');
    expect(formatPercentage(12.345)).toBe('12%');
    expect(formatPercentage(100)).toBe('100%');
  });
  
  test('supports precision', () => {
    expect(formatPercentage(12.345, 2)).toBe('12.35%');
    expect(formatPercentage(1234.5, 1)).toBe('1,234.5%');
    expect(formatPercentage(-0.5, 1)).toBe('-0.5%');
  });
});
