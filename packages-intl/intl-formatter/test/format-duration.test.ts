import {
  describe,
  test,
  expect
} from 'vitest';

import {
  formatDuration
} from '../src';

describe('formatDuration(duration: number, locale?: string): string', () => {
  test('formats zero and milliseconds', () => {
    expect(formatDuration(0)).toBe('');
    expect(formatDuration(999)).toBe('999ms');
    expect(formatDuration(1500)).toBe('1s 500ms');
  });
  
  test('formats minutes, hours and days', () => {
    expect(formatDuration(1000)).toBe('1s');
    expect(formatDuration(65000)).toBe('1m 5s');
    expect(formatDuration(3661500)).toBe('1h 1m 1s 500ms');
    expect(formatDuration(90061000)).toBe('1d 1h 1m 1s');
    expect(formatDuration(86400500)).toBe('1d 500ms');
  });
  
  test('formats for the locale', () => {
    expect(formatDuration(90061000, 'zh-CN')).toBe('1天1小时1分钟1秒');
    expect(formatDuration(90061000, 'zh_CN')).toBe('1天1小时1分钟1秒');
    expect(formatDuration(90061000, 'zhCN')).toBe('1天1小时1分钟1秒');
  });
  
  test('falls back when Intl.DurationFormat is unavailable or the locale is invalid', () => {
    expect(formatDuration(0, 'invalid locale!')).toBe('');
    expect(formatDuration(1500, 'invalid locale!')).toBe('1s 500ms');
    expect(formatDuration(90061000, 'invalid locale!')).toBe('1d 1h 1m 1s');
  });
});
