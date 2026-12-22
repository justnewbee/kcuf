import {
  IHijackResult
} from '../types';
import {
  DATA_ROUTE_PATH,
  DATA_ROUTE_NOT
} from '../const';

export default function condition(el: HTMLElement, e: MouseEvent): IHijackResult | undefined {
  let href: string | null;
  
  if (el.tagName === 'A') {
    // 忽略 Meta 点击、下载、有 target 的和带特定属性的
    if (e.metaKey || el.hasAttribute('download') || el.getAttribute('target') || el.hasAttribute(DATA_ROUTE_NOT)) {
      return;
    }
    
    href = el.getAttribute('href');
  } else {
    href = el.getAttribute(DATA_ROUTE_PATH);
  }
  
  if (!href || /^(?:https?:)?\/\//.test(href)) { // 忽略没有 href 或 href 为绝对 URL
    return;
  }
  
  try {
    const url = new URL(href, location.href);
    
    if (url.protocol === location.protocol && url.host === location.host) {
      return {
        href,
        pathname: url.pathname,
        search: url.search,
        hash: url.hash
      };
    }
  } catch (_err) {
    // ignore
  }
}
