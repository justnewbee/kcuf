# @kcuf/intl-helper

> Intl 工具箱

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
