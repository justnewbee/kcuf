import {
  describe,
  test,
  expect
} from 'vitest';

import {
  formatNumber
} from '../src';

describe('formatNumber(n: number, options?: number | Intl.NumberFormatOptions, locale?: string): string', () => {
  test('formats numbers for the locale', () => {
    expect(formatNumber(1234.567)).toBe('1,234.567');
    expect(formatNumber(-1234.5)).toBe('-1,234.5');
    expect(formatNumber(1234567.891)).toBe('1,234,567.891');
    expect(formatNumber(1234.567, undefined, 'de-DE')).toBe('1.234,567');
    expect(formatNumber(1234.567, undefined, 'de_DE')).toBe('1.234,567');
    expect(formatNumber(1234.567, undefined, 'deDE')).toBe('1.234,567');
  });
  
  test('accepts precision as a number', () => {
    expect(formatNumber(1234.567, 2)).toBe('1,234.57');
    expect(formatNumber(1234.567, 0)).toBe('1,235');
    expect(formatNumber(0, 2)).toBe('0');
  });
  
  test('accepts Intl.NumberFormatOptions', () => {
    expect(formatNumber(1234.567, {
      maximumFractionDigits: 2
    })).toBe('1,234.57');
    expect(formatNumber(0.256, {
      style: 'percent'
    })).toBe('26%');
  });
  
  test('falls back when the locale is invalid', () => {
    expect(formatNumber(1234.567, 2, 'invalid locale!')).toBe('1,234.57');
    expect(formatNumber(1234567.891, undefined, 'invalid locale!')).toBe('1,234,567.891');
  });
});
