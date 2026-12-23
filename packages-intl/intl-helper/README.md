# @kcuf/intl-helper

> Intl 工具箱

## detectLocale

读取运行环境语言并归一化为标准 BCP 47 形式。

获取顺序：

1. 存在全局 `navigator` 时（浏览器，以及 Node.js ≥ 21.2.0）取 `navigator.language`
2. 否则尝试 `Intl.DateTimeFormat().resolvedOptions().locale`
3. 两者都取不到（或 `Intl` 抛错）时使用 `fallbackLocale`（默认 `'en-US'`）

返回值会经过 `normalizeLocale` 归一化，`fallbackLocale` 也一样。

```ts
import {
  detectLocale
} from '@kcuf/intl-helper';

// 自动读取运行环境语言
detectLocale(); // → 如 'zh-CN'

// 无法读取运行环境语言时使用指定的兜底 locale
detectLocale('zh-CN');
```

## normalizeLocale

把各种不规范的 locale 写法归一化成标准的 BCP 47 形式。

处理流程：

1. **预处理**：去掉首尾空白，把下划线和空格替换为 `-`，在连写的小写/大写字母之间插入 `-`（如 `zhCN` → `zh-CN`），并合并连续的 `-`
2. **规范化**：优先用 `Intl.getCanonicalLocales` 规范化
3. **兜底**：`Intl.getCanonicalLocales` 抛错时（如非法或非标准的 locale），手动按 subtag 规范化大小写：语言小写、script 首字母大写、region 全大写、其余小写

```ts
import {
  normalizeLocale
} from '@kcuf/intl-helper';

normalizeLocale('zh_CN'); // → 'zh-CN'
normalizeLocale('zhCN'); // → 'zh-CN'
normalizeLocale('ZH-hant-tw'); // → 'zh-Hant-TW'
normalizeLocale('en-us'); // → 'en-US'

// Intl 无法识别时走兜底逻辑
normalizeLocale('zh_hant_x'); // → 'zh-Hant-x'
normalizeLocale('zh TW x'); // → 'zh-TW-x'
normalizeLocale('invalid locale!'); // → 'invalid-locale!'
normalizeLocale(''); // → ''
```

## escapeIntlValues

转义 `values` 对象中的字符串值：把 `&`、`<`、`>` 分别替换为 `&amp;`、`&lt;`、`&gt;`（优先转义 `&`，避免已有实体被二次转义）。非字符串值原样保留，且不修改传入的对象。

```ts
import {
  escapeIntlValues
} from '@kcuf/intl-helper';

escapeIntlValues({
  name: '<b>World</b>',
  count: 3
}); // → { name: '&lt;b&gt;World&lt;/b&gt;', count: 3 }
```
