import {
  FormatDateOptions
} from '@formatjs/intl';

const DEFAULT_DATE_TIME_OPTIONS: FormatDateOptions = {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23'
};

const DATE_TIME_FIELD_KEYS = [
  'weekday',
  'era',
  'year',
  'month',
  'day',
  'hour',
  'minute',
  'second',
  'fractionalSecondDigits',
  'timeZoneName'
] as const;

/**
 * 未显式指定日期时间风格或字段时，在默认的日期时间格式上叠加选项（如 hour12、timeZone）
 */
export default function resolveDateTimeOptions(options?: FormatDateOptions): FormatDateOptions {
  if (!options) {
    return DEFAULT_DATE_TIME_OPTIONS;
  }
  
  const hasStyle = options.dateStyle !== undefined || options.timeStyle !== undefined;
  const hasField = DATE_TIME_FIELD_KEYS.some(k => options[k] !== undefined);
  
  if (hasStyle || hasField) {
    return options;
  }
  
  return {
    ...DEFAULT_DATE_TIME_OPTIONS,
    ...options
  };
}
