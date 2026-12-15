import {
  describe,
  test,
  expect
} from 'vitest';

import formatDateFallback from '../src/util/format-date-fallback';

describe('formatDateFallback(date: Date, format?: string): string', () => {
  const date = new Date(2021, 8, 5, 7, 3, 9, 45);
  
  test('uses the default pattern', () => {
    expect(formatDateFallback(date)).toBe('2021-09-05 07:03:09');
  });
  
  test('pads multi-char tokens and keeps single-char tokens unpadded', () => {
    expect(formatDateFallback(date, 'YYYY-MM-DD HH:mm:ss')).toBe('2021-09-05 07:03:09');
    expect(formatDateFallback(date, 'YYYY-M-D H:m:s')).toBe('2021-9-5 7:3:9');
  });
  
  test('formats quarter and milliseconds', () => {
    expect(formatDateFallback(date, 'Q S')).toBe('3 45');
  });
});
