import {
  IntlValues,
  escapeIntlValues
} from '@kcuf/intl-helper';

/**
 * 替换插值，将 `{xx}` 的地方用 `values.xx` 替换
 */
export default function formatText<V extends IntlValues>(text: string, values?: V, escapeValues?: boolean): string {
  const resolvedValues = values && escapeValues ? escapeIntlValues(values) : values;
  
  return text.replace(/\\?{([^}]+)}/g, (match: string, k: string) => {
    if (match.startsWith('\\')) {
      return match.slice(1);
    }
    
    const value = resolvedValues?.[k];
    
    if (value === undefined) {
      return '';
    }
    
    return String(value);
  });
}
