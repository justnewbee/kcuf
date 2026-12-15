import preprocessLocale from './preprocess-locale';
import canonicalizeLocaleFallback from './canonicalize-locale-fallback';

export default function normalizeLocale(localeString: string): string {
  const locale = preprocessLocale(localeString);
  
  try {
    return Intl.getCanonicalLocales(locale)[0] ?? locale;
  } catch {
    return canonicalizeLocaleFallback(locale);
  }
}
