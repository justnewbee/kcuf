import {
  TIntlValues
} from '../types';

/**
 * Escape intl values to prevent XSS.
 */
export default function escapeIntlValues(values: TIntlValues): TIntlValues {
  const sanitized = {
    ...values
  };
  
  for (const k in sanitized) {
    const value = sanitized[k];
    
    if (typeof value === 'string') {
      sanitized[k] = value.replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }
  }
  
  return sanitized;
}
