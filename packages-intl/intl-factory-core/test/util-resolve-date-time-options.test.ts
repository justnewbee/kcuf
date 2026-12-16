import {
  describe,
  test,
  expect
} from 'vitest';

import resolveDateTimeOptions from '../src/util/resolve-date-time-options';

describe('resolveDateTimeOptions(options?: FormatDateOptions): FormatDateOptions', () => {
  test('returns the default date time options when options are omitted', () => {
    expect(resolveDateTimeOptions()).toEqual({
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23'
    });
  });
  
  test('merges non-conflicting options onto the defaults', () => {
    expect(resolveDateTimeOptions({
      hour12: true,
      timeZone: 'UTC'
    })).toEqual({
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
      hour12: true,
      timeZone: 'UTC'
    });
  });
  
  test('uses the given options when styles are specified', () => {
    const options = {
      dateStyle: 'short' as const,
      timeStyle: 'short' as const
    };
    
    expect(resolveDateTimeOptions(options)).toBe(options);
  });
  
  test('uses the given options when date time fields are specified', () => {
    const options = {
      year: 'numeric' as const,
      month: '2-digit' as const
    };
    
    expect(resolveDateTimeOptions(options)).toBe(options);
  });
});
