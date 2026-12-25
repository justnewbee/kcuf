# @kcuf/intl-factory

基于 `@kcuf/intl-factory-core` 的 React 增强版 intl 工厂：在纯文本国际化的基础上，通过 key 上的**指令后缀**（或显式参数）按需支持内联 HTML 和按原始换行渲染多行结构（`p` / `ul` / `ol` / `hr`）。

底层消息格式化由 `@formatjs/intl` 提供，文案遵循 ICU MessageFormat 语法；本包只在其上增加 React 渲染与指令约定。

## 特性

* ⚡ **继承 core 能力**：locale 归一化、消息回退（`locale` → `defaultLocale` → `en-US`）、TS key 约束、`extends` 继承、`IntlShape` 成员（`formatNumber`、`formatDate`、`locale` 等）全部来自 `@kcuf/intl-factory-core`
* 📝 **`!html` 指令**：key 中包含 `!html` 时，文案中的 HTML 会通过 `IntlRc` 渲染（`<span class="kcuf-intl">`）；`IntlRc` 在渲染前会移除 `script` / `style` 及 `img` 的 `onload` / `onerror` 属性
* 📄 **`!lines` 指令**：key 中包含 `!lines` 时，文案按 `\n` 拆分为多行并渲染为结构化元素（`<div class="kcuf-intl">` 包裹）：
  - 普通行 → `<p>`
  - 以 `*` 或 `-` 加空格开头 → `<ul><li>`
  - 以数字加 `.` 和空格开头 → `<ol><li>`
  - 单独一行 3 个及以上 `-` → `<hr>`
  - 列表项前加缩进（空格或制表符）会作为上一列表项的嵌套子列表，支持多层嵌套以及 `ul`/`ol` 混用
* 🧩 **指令可组合**：`!html!lines` 同时启用，多行结构中的每段文本仍可按 HTML 渲染
* 🎯 **显式指令覆盖**：第三个参数 `instructionsOverride` 可在不修改 key 的情况下开启或关闭指令，优先级高于 key 中的指令
* 🔒 **默认纯文本**：未带任何指令时直接返回 `string`，HTML 和换行都按字面输出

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

## API

### `intlFactory(messagesMap, options?): IntlFn<M & E>`

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `messagesMap` | `Record<string, M>` | - | 以 locale 为 key、message 映射为 value 的对象 |
| `options.locale` | `string` | `'en-US'` | 目标 locale |
| `options.defaultLocale` | `string` | `'en-US'` | 目标 locale 缺少 key 时使用的兜底 locale |
| `options.extends` | `IntlFn<E>`（可为 core 或本包返回的 intl） | - | 要继承的 intl 实例，继承其 messages；相同 key 以当前 `messagesMap` 为准，可多层继承 |
| `options.instructionSeparator` | `string` | `'!'` | 指令分隔符，key 按此字符拆分后识别指令 |
| `options.htmlInstruction` | `string` | `'html'` | HTML 指令名 |
| `options.linesInstruction` | `string` | `'lines'` | 多行指令名 |

未传 `extends` 时泛型 `E` 默认为 `never`，返回值类型为 `IntlFn<M>`；传入后为 `IntlFn<M & E>`，合法 key 为 `keyof M | keyof E`，继承的 key 同样适用 `!html` / `!lines` 指令：

```tsx
const base = intlFactory({
  'en-US': {
    'greeting:{user}': 'Hello, {user}!',
    'message!html': 'Text with <strong>bold</strong>.'
  }
});
const extended = intlFactory({
  'en-US': {
    title: 'Title'
  }
}, {
  extends: base
});

extended('greeting:{user}', {
  user: 'World'
}); // → 'Hello, World!'
extended('message!html'); // 仍按 !html 指令渲染
extended('missing'); // 💥 编译报错
```

返回值 `intl` 是可调用的 `IntlShape`：

```ts
intl(id, values?, instructionsOverride?)
```

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `keyof M` | message key，可带指令后缀（如 `'message!html!lines'`） |
| `values` | `IntlValues \| null` | 插值变量；无变量时可省略或传 `null` |
| `instructionsOverride` | `{ html?: boolean; lines?: boolean; shouldEscapeValues?: boolean }` | 显式指令，会覆盖 key 中解析出的同名指令；`shouldEscapeValues` 控制是否转义 `values` |

* 无 `html` 且无 `lines` 指令时返回 `string`
* 启用任一指令时返回 `ReactElement`（实际渲染为 `@kcuf/intl-rc` 组件）
* `shouldEscapeValues` 默认为 `false`，`values` 中的字符串按原样插入；设为 `true` 时先对 `&`、`<`、`>` 做转义（不修改原对象）。`!html` 渲染时会经 `sanitizeHtml` 做基础清理，但它不是完整 sanitizer；当插值来自不可信来源时请传入 `shouldEscapeValues: true`，或由调用方自行转义
* `lines` 指令仅在文案按 `\n` 拆分后多于一行时生效，否则回退到普通文本/HTML 逻辑
* 返回值同时保留 core 的 `IntlShape` 成员（`formatNumber`、`formatDate`、`locale`、`defaultLocale` 等）以及 `getOriginalMessage(key)`；`formatMessage` 与 `$t` 已被移除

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

## ICU MessageFormat 与 `@formatjs/intl`

本包的国际化格式化能力来自 `@formatjs/intl`（通过 `@kcuf/intl-factory-core` 接入），因此 message 直接支持 ICU MessageFormat 的常规与高级语法，无需额外解析库：

* 参数插值：`Hello, {name}!`
* 数字、百分比、货币、紧凑写法及 skeleton：`{count, number}`、`{ratio, number, percent}`、`{price, number, ::currency/CNY}`、`{views, number, ::compact-short}`
* 日期与时间：`{ts, date, medium}`、`{ts, time, short}`
* 复数：`{count, plural, =0 {No items} one {# item} other {# items}}`，支持 `offset` 与 `#` 占位
* 选择：`{gender, select, male {He} female {She} other {They}}`
* 序数：`{rank, selectordinal, one {#st} two {#nd} few {#rd} other {#th}}`
* 嵌套与转义：`select` 内嵌 `plural`、单引号转义字面量 `'{name}'`

更多示例见 Storybook 的 `Icu` story（`stories/story-icu.tsx`）。

注意事项：

* `!html` / `!lines` 是本包在 ICU 之上增加的 key 指令约定，不是 ICU 标准语法
* 由于 `@kcuf/intl-factory-core` 固定 `ignoreTag: true`，ICU rich text / tag 语法（如 `<b>{name}</b>`）不会被解析，尖括号按字面量输出；需要 HTML 时请使用 `!html` 指令由 `@kcuf/intl-rc` 渲染
* plural / selectordinal 的分支按 CLDR 的 locale 规则选择（例如 `en-US` 有 `one` / `other`，`zh-CN` 通常只有 `other`）；需要精确匹配数量时使用 `=0`、`=1` 等显式选择器
* 具体支持的语法与边界与 `@formatjs/intl` 一致；只需要格式化字符串时也可以直接使用 `@formatjs/intl` 或 `@kcuf/intl-factory-core`

## Node 端与非 React 场景

本包返回类型可能是 `ReactElement`，并依赖 React / styled-components（经由 `@kcuf/intl-rc` 渲染 HTML 与多行结构），适合浏览器 React 应用。Node 服务、CLI、构建脚本、测试等不使用 React 的场景请使用 `@kcuf/intl-factory-core`：

* 同样基于 `@formatjs/intl`，完整支持上述 ICU MessageFormat 语法
* 返回值始终是纯文本 `string`，不引入 React 运行时与 JSX 渲染依赖
* 同样提供 locale 归一化、消息回退、TS key 约束、`getOriginalMessage`、`shouldEscapeValues` 等能力

```ts
import intlFactory from '@kcuf/intl-factory-core';

const intl = intlFactory({
  'en-US': {
    greeting: 'Hello, {name}!',
    items: '{count, plural, =0 {No items} one {# item} other {# items}}'
  },
  'zh-CN': {
    'greeting': '你好，{name}！',
    'items': '{count, plural, =0 {没有条目} other {# 个条目}}'
  }
}, {
  locale: 'zh-CN'
});

intl('greeting', {
  name: 'World'
}); // → '你好，World!'
intl('items', {
  count: 3
}); // → '3 个条目'
```

### 包之间的关系

* `@kcuf/intl-factory-core`：纯文本、跨环境（含 Node）的格式化核心，无 React 依赖
* `@kcuf/intl-factory`（本包）：在 core 之上增加 `!html` / `!lines` 指令与 `ReactElement` 返回
* `@kcuf/intl-rc`：本包实际使用的 React 渲染组件，负责 HTML 清理与多行结构样式
