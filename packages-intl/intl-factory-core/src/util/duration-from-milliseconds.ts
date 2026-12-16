const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

interface IDurationInput {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
}

/**
 * 将毫秒数拆分为 Intl.DurationFormat 所需的 duration input
 */
export default function durationFromMilliseconds(duration: number): IDurationInput {
  const rounded = Math.round(duration);
  
  return {
    days: Math.floor(rounded / DAY),
    hours: Math.floor(rounded % DAY / HOUR),
    minutes: Math.floor(rounded % HOUR / MINUTE),
    seconds: Math.floor(rounded % MINUTE / SECOND),
    milliseconds: rounded % SECOND
  };
}
