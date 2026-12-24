/**
 * Preprocess locale string to avoid Intl.getCanonicalLocales throwing「RangeError: invalid language tag」，
 * similar to zh_CN、zhCN、zh CN etc. will throw error, but zhCnn will not.
 */
export default function preprocessLocale(locale: string): string {
  return locale.trim()
    .replace(/[_ ]/g, '-')
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/-{2,}/g, '-');
}
