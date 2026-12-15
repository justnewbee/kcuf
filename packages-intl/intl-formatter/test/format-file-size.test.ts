import {
  describe,
  test,
  expect
} from 'vitest';

import {
  formatFileSize
} from '../src';

describe('formatFileSize(size: number, precision?: number): string', () => {
  test('formats bytes', () => {
    expect(formatFileSize(0)).toBe('0B');
    expect(formatFileSize(999)).toBe('999B');
    expect(formatFileSize(1023)).toBe('1,023B');
  });
  
  test('formats KB, MB, GB and TB', () => {
    expect(formatFileSize(1024)).toBe('1KB');
    expect(formatFileSize(1536)).toBe('1.5KB');
    expect(formatFileSize(1024 ** 2)).toBe('1MB');
    expect(formatFileSize(1024 ** 3)).toBe('1GB');
    expect(formatFileSize(1024 ** 4)).toBe('1TB');
    expect(formatFileSize(1024 ** 5)).toBe('1,024TB');
  });
  
  test('supports precision', () => {
    expect(formatFileSize(1536, 0)).toBe('2KB');
    expect(formatFileSize(1234567, 3)).toBe('1.177MB');
  });
});
