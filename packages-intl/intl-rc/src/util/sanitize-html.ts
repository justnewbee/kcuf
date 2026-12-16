const REG_SCRIPT_STYLE = /<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;
const REG_SCRIPT_STYLE_TAG = /<\/?(?:script|style)\b[^>]*>/gi;
const REG_IMG = /<img\b[^>]*>/gi;

export default function sanitizeHtml(html: string): string {
  return html.replace(REG_SCRIPT_STYLE, '')
    .replace(REG_SCRIPT_STYLE_TAG, '')
    .replace(REG_IMG, tag => tag.replace(/(\s|["'/])on(?:load|error)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, (_m, sep: string) => sep.trim() ? sep : ''));
}
