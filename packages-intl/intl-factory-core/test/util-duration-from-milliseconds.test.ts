import {
  describe,
  test,
  expect
} from 'vitest';

import durationFromMilliseconds from '../src/util/duration-from-milliseconds';

describe('durationFromMilliseconds(duration: number): IDurationInput', () => {
  test('splits milliseconds into days, hours, minutes, seconds and milliseconds', () => {
    expect(durationFromMilliseconds(0)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0
    });
    expect(durationFromMilliseconds(1500)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 1,
      milliseconds: 500
    });
    expect(durationFromMilliseconds(90061001)).toEqual({
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
      milliseconds: 1
    });
  });
  
  test('rounds fractional milliseconds', () => {
    expect(durationFromMilliseconds(1.4).milliseconds).toBe(1);
    expect(durationFromMilliseconds(999.6)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 1,
      milliseconds: 0
    });
  });
});
