import {
  TIntlValues
} from '../types';

export default function escapeValues(values: TIntlValues): TIntlValues {
  const sanitized = {
    ...values
  };
  
  for (const key in sanitized) {
    const value = sanitized[key];
    
    if (typeof value === 'string') {
      sanitized[key] = value.replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }
  }
  
  return sanitized;
}
