import {
  normalizeLocale
} from '@kcuf/intl-helper';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/**
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat
 */
export default function formatDuration(duration: number, locale = 'en-US'): string {
  const days = Math.floor(duration / DAY);
  const hours = Math.floor((duration % DAY) / HOUR);
  const minutes = Math.floor((duration % DAY % HOUR) / MINUTE);
  const seconds = Math.floor((duration % DAY % HOUR % MINUTE) / SECOND);
  const milliseconds = duration % SECOND;
  
  try {
    return new Intl.DurationFormat(normalizeLocale(locale), {
      style: 'narrow'
    }).format({
      days,
      hours,
      minutes,
      seconds,
      milliseconds
    });
  } catch (_err) {
    return [
      days > 0 ? `${days}d` : undefined,
      hours > 0 ? `${hours}h` : undefined,
      minutes > 0 ? `${minutes}m` : undefined,
      seconds > 0 ? `${seconds}s` : undefined,
      milliseconds > 0 ? `${milliseconds}ms` : undefined
    ].filter(v => v).join(' ');
  }
}
