# @kcuf/intl-factory

基于 `@kcuf/intl-factory-core` 的 React 增强版 intl 工厂：在纯文本国际化的基础上，通过 key 上的**指令后缀**（或显式参数）按需支持内联 HTML 和按原始换行渲染多行结构（`p` / `ul` / `ol` / `hr`）。

## Why

`@kcuf/intl-factory-core` 固定 `ignoreTag: true`，只返回纯文本 `string`，不解析也不渲染任何标签。但实际业务偶尔需要在文案中保留少量有语义的内联标签（如 `<strong>`、`<code>`、`<a>`）或按换行输出列表：

* 默认行为保持安全：不带指令的 key 仍返回纯文本 `string`，HTML 只会作为字面量输出，不会被解析
* 需要富文本时，在 key 末尾加 `!html` / `!lines` 指令即可，无需另写一套 `dangerouslySetInnerHTML`
* 指令由 TS 约束的 message key 携带，key 写错仍然在编译期报错

## 快速开始

```tsx
import intlFactory from '@kcuf/intl-factory';

const intl = intlFactory({
  'en-US': {
    'hello:{user}': 'Hello, {user}!',
    'message!html': 'Text with <strong>bold</strong> and <code>code</code>.',
    'message!lines': `First paragraph.
* Unordered 1
* Unordered 2
---
1. Ordered 1
2. Ordered 2`
  },
  'zh-CN': {
    'hello:{user}': '你好，{user}！',
    'message!html': '带 <strong>粗体</strong> 和 <code>代码</code> 的文本。',
    'message!lines': `第一段。
* 无序 1
* 无序 2
---
1. 有序 1
2. 有序 2`
  }
}, {
  locale: 'zh-CN'
});

intl('hello:{user}', {
  user: 'World'
}); // → '你好，World!'（纯文本 string）
intl('message!html'); // → <span class="kcuf-intl">...</span>（ReactElement，渲染 HTML）
intl('message!lines'); // → <div class="kcuf-intl">...</div>（ReactElement，渲染多行结构）
```

## 特性

* ⚡ **继承 core 能力**：locale 归一化、消息回退（`locale` → `defaultLocale` → `en-US`）、TS key 约束、`IntlShape` 成员（`formatNumber`、`formatDate`、`locale` 等）全部来自 `@kcuf/intl-factory-core`
* 📝 **`!html` 指令**：key 中包含 `!html` 时，文案中的 HTML 会通过 `IntlRc` 渲染（`<span class="kcuf-intl">`）；同时会对 `values` 中的字符串做 HTML 转义，避免插值注入
* 📄 **`!lines` 指令**：key 中包含 `!lines` 时，文案按 `\n` 拆分为多行并渲染为结构化元素（`<div class="kcuf-intl">` 包裹）：
  - 普通行 → `<p>`
  - 以 `*` 或 `-` 加空格开头 → `<ul><li>`
  - 以数字加 `.` 和空格开头 → `<ol><li>`
  - 单独一行 3 个及以上 `-` → `<hr>`
  - 列表项前加缩进（空格或制表符）会作为上一列表项的嵌套子列表，支持多层嵌套以及 `ul`/`ol` 混用
* 🧩 **指令可组合**：`!html!lines` 同时启用，多行结构中的每段文本仍可按 HTML 渲染
* 🎯 **显式指令覆盖**：第三个参数 `instructionsOverride` 可在不修改 key 的情况下开启或关闭指令，优先级高于 key 中的指令
* 🔒 **默认纯文本**：未带任何指令时直接返回 `string`，HTML 和换行都按字面输出

## API

### `intlFactory(messagesMap, options?): IntlT<M>`

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `messagesMap` | `Record<string, M>` | - | 以 locale 为 key、message 映射为 value 的对象 |
| `options.locale` | `string` | `'en-US'` | 目标 locale |
| `options.defaultLocale` | `string` | `'en-US'` | 目标 locale 缺少 key 时使用的兜底 locale |
| `options.instructionSeparator` | `string` | `'!'` | 指令分隔符，key 按此字符拆分后识别指令 |
| `options.htmlInstruction` | `string` | `'html'` | HTML 指令名 |
| `options.linesInstruction` | `string` | `'lines'` | 多行指令名 |

返回值 `intl` 是可调用的 `IntlShape`：

```ts
intl(id, values?, instructionsOverride?)
```

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `keyof M` | message key，可带指令后缀（如 `'message!html!lines'`） |
| `values` | `IntlValues \| null` | 插值变量；无变量时可省略或传 `null` |
| `instructionsOverride` | `{ html?: boolean; lines?: boolean }` | 显式指令，会覆盖 key 中解析出的同名指令 |

* 无 `html` 且无 `lines` 指令时返回 `string`
* 启用任一指令时返回 `ReactElement`（实际渲染为 `@kcuf/intl-rc` 组件）
* 启用 `html` 指令时，`values` 中的字符串会先做 `&`、`<`、`>` 转义；关闭时原样插入
* `lines` 指令仅在文案按 `\n` 拆分后多于一行时生效，否则回退到普通文本/HTML 逻辑
* 返回值同时保留 core 的 `IntlShape` 成员（`formatNumber`、`formatDate`、`locale`、`defaultLocale` 等）；`formatMessage` 与 `$t` 已被移除

## 使用示例

### 使用指令

```tsx
intl('message!html'); // 渲染文案中的 HTML
intl('hello:{user}!lines', { user: 'World' }); // 按换行渲染多行
intl('message!html!lines'); // 同时渲染 HTML 与多行
```

注意：指令是 key 的一部分，`messagesMap` 中必须有对应的完整 key（例如 `'hello:{user}!html'`），而不是仅在查询时拼接。

### 使用 `instructionsOverride` 显式开关

```tsx
intl('html:without_html', undefined, {
  html: true
}); // 即使 key 没有 !html，也按 HTML 渲染

intl('message!html', undefined, {
  html: false
}); // 覆盖 key 中的 !html，输出字面量文本
```

### 自定义指令

```tsx
const intl = intlFactory({
  'en-US': {
    'greeting/raw': 'Hello, <em>World</em>!',
    'greeting/multi': `Line 1
Line 2`
  }
}, {
  instructionSeparator: '/',
  htmlInstruction: 'raw',
  linesInstruction: 'multi'
});

intl('greeting/raw'); // 渲染 HTML
intl('greeting/multi'); // 渲染多行
```

### 与 `@kcuf/intl-factory-core` 的关系

* 只需要纯文本 `string` 时，直接用 `@kcuf/intl-factory-core` 即可，体积更小且不依赖 React / styled-components
* 文案中需要内联 HTML 或多行列表时，使用本包；富文本渲染由 `@kcuf/intl-rc` 完成
