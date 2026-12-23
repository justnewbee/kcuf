/**
 * 预处理 locale string 避免 Intl.getCanonicalLocales 报错「RangeError: invalid language tag」，
 * 类似 zh_CN、zhCN、zh CN 等都会报错，但 zhCnn 不会。
 */
export default function preprocessLocale(locale: string): string {
  return locale.trim()
    .replace(/[_ ]/g, '-')
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/-{2,}/g, '-');
}
