import {
  preprocessLocale,
  canonicalizeLocaleFallback
} from '../util';

/**
 * Turn locale string into canonicalized [BCP 47](https://developer.mozilla.org/en-US/docs/Glossary/BCP_47_language_tag) form.
 *
 * e.g. zh_CN、zhCN、zh CN → zh-CN，ZH-hant-tw → zh-Hant-TW
 */
export default function normalizeLocale(localeString: string): string {
  const locale = preprocessLocale(localeString);
  
  try {
    return Intl.getCanonicalLocales(locale)[0] ?? locale;
  } catch {
    return canonicalizeLocaleFallback(locale);
  }
}
