import {
  describe,
  test,
  expect
} from 'vitest';

import {
  formatDate
} from '../src';

describe('formatDate(date: Date, format?: TDateFormat, locale?: string): string', () => {
  const date = new Date(2021, 8, 12, 0, 9, 12);
  
  test('formats date', () => {
    expect(formatDate(date, 'date')).toBe('Sep 12, 2021');
    expect(formatDate(date, 'date', 'zh-CN')).toBe('2021年9月12日');
    expect(formatDate(date, 'date', 'zh_CN')).toBe('2021年9月12日');
    expect(formatDate(date, 'date', 'zhCN')).toBe('2021年9月12日');
  });
  
  test('formats time with 24-hour cycle', () => {
    expect(formatDate(date, 'time')).toBe('00:09:12');
    expect(formatDate(date, 'time', 'zh-CN')).toBe('00:09:12');
  });
  
  test('formats date and time by default', () => {
    expect(formatDate(date)).toBe('Sep 12, 2021, 00:09:12');
    expect(formatDate(date, 'dateTime')).toBe('Sep 12, 2021, 00:09:12');
  });
  
  test('falls back to patterns when the locale is invalid', () => {
    const d = new Date(2021, 8, 12, 9, 5, 7);
    
    expect(formatDate(d, 'date', 'invalid locale!')).toBe('2021-09-12');
    expect(formatDate(d, 'time', 'invalid locale!')).toBe('09:05:07');
    expect(formatDate(d, 'dateTime', 'invalid locale!')).toBe('2021-09-12 09:05:07');
    expect(formatDate(d, undefined, 'invalid locale!')).toBe('2021-09-12 09:05:07');
  });
});
