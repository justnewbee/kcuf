import {
  preprocessLocale,
  canonicalizeLocaleFallback
} from '../util';

/**
 * 把不规范的 locale 写法归一化为标准 [BCP 47](https://developer.mozilla.org/en-US/docs/Glossary/BCP_47_language_tag) 形式，
 * 如 zh_CN、zhCN、zh CN → zh-CN，ZH-hant-tw → zh-Hant-TW；
 * Intl.getCanonicalLocales 失败时退回到手动的大小写规范化。
 */
export default function normalizeLocale(localeString: string): string {
  const locale = preprocessLocale(localeString);
  
  try {
    return Intl.getCanonicalLocales(locale)[0] ?? locale;
  } catch {
    return canonicalizeLocaleFallback(locale);
  }
}
