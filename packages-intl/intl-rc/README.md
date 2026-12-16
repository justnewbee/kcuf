# @kcuf/intl-rc

一个轻量的 React 组件：将纯文本按需渲染为安全的 HTML 或带最小样式的多行结构（`p` / `ul` / `ol` / `hr`）。

它是 [`@kcuf/intl-factory`](../intl-factory) 的底层渲染组件，也可以单独使用。

## Why

国际化文案通常以字符串存储，但少量场景需要：

* 文案中包含内联语义标签（如 `<strong>`、`<code>`、`<a>`）
* 文案按原始换行表达段落、列表和分隔线，而不是引入一整套 Markdown 解析器

本组件用极小的语法覆盖这些场景，并默认提供基础清理与统一样式：

* **默认纯文本**：只有显式启用或文案包含 HTML 特征时才渲染 HTML，其余直接返回字符串
* **可控的多行语法**：支持段落、无序列表、有序列表、分隔线以及按缩进嵌套的列表
* **基础清理**：渲染 HTML 前移除 `script` / `style` 及 `img` 的 `onload` / `onerror` 属性
* **最小样式**：内置少量元素间距和列表样式，不依赖外部 CSS

## 快速开始

```tsx
import IntlRc from '@kcuf/intl-rc';

// 纯文本：直接返回字符串，不包裹任何元素
<IntlRc text="Hello, World!" /> // → 'Hello, World!'

// HTML：默认开启，text 含 < 或 & 时渲染为 <span class="kcuf-intl">
<IntlRc text="Hello, <em>World</em>!" />
// → <span class="kcuf-intl">Hello, <em>World</em>!</span>

// 多行结构：按 \n 拆分渲染为 <div class="kcuf-intl">
<IntlRc
  lines
  text={`First line
Second line
* Item A
* Item B
1. Item C
2. Item D`}
/>
```

## 特性

* 🧵 **三种输出模式**：纯文本 `string`、HTML `<span class="kcuf-intl">`、多行结构 `<div class="kcuf-intl">`
* 📄 **多行语法**：普通行生成 `<p>`，以 `*` 或 `-` 加空格开头生成 `<ul>`，以数字加 `.` 和空格开头生成 `<ol>`，单独一行 3 个及以上 `-` 生成 `<hr>`
* 🌲 **嵌套列表**：列表项按行首缩进（空格或 Tab）自动嵌套，同一层级类型变化时开启同级新列表；遇到普通段落或分隔线会结束当前列表上下文
* 🖍 **HTML 与多行可组合**：`lines` 开启时，段落和列表项内部的 HTML 仍按 `html` 选项渲染；`html` 为 `false` 时全部按字面文本输出
* 🧹 **基础 HTML 清理**：移除 `script` / `style` 标签及其内容，移除 `img` 上的 `onload` / `onerror` 内联事件属性（大小写不敏感）
* 🎨 **内置最小样式**：`<div class="kcuf-intl">` 内的 `p` / `ul` / `ol` 保持继承字号与行高；无序列表嵌套使用 `disc` / `square` / `circle`，有序列表嵌套使用 `decimal` / `lower-roman`；`strong`、`em`、`code`、`kbd`、`hr` 也有黑白主题通用的默认样式（`code` 与 `kbd` 使用中性灰半透明背景，`hr` 使用中性灰分隔线）

## API

### `<IntlRc text html? lines? />`

| Prop | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | - | 需要渲染的文本 |
| `html` | `boolean` | `true` | 是否将文案中的 HTML 作为 HTML 渲染 |
| `lines` | `boolean` | `false` | 是否按 `\n` 多行语法渲染为结构化元素 |

导出类型：`IntlProps`。

## 渲染规则

按以下顺序决定输出：

1. `lines` 为 `true` 且 `text.split('\n')` 多于一行：渲染为 `<div class="kcuf-intl">`，内部按多行语法生成对应结构
2. 否则，`html` 为 `true` 且 `text` 包含 `<` 或 `&`：渲染为 `<span class="kcuf-intl">`，内容经 `sanitizeHtml` 处理后通过 `dangerouslySetInnerHTML` 输出
3. 否则直接返回 `text` 字符串本身；空字符串不产生任何节点

注意：`lines` 为 `true` 但文案只有一行时不会生成列表结构，而是回退到上面的 HTML / 纯文本逻辑。

## 多行语法

按 `\n` 拆分为逐行解析：

| 行格式 | 生成元素 | 说明 |
| --- | --- | --- |
| 普通行 | `<p>` | 连续普通行分别生成独立的 `<p>` |
| `*` 或 `-` 加空格开头 | `<ul><li>` | 列表前缀会被移除，只保留内容 |
| 数字加 `.` 和空格开头 | `<ol><li>` | 如 `1.`、`2.`，前缀会被移除 |
| 单独一行 `---`（3 个及以上 `-`） | `<hr>` | 该行不能有其他字符；连续多个 `---` 只会生成一个 `<hr>` |

嵌套与组合规则：

* 行首缩进越深，越作为上一条列表项的嵌套子列表
* 同一缩进下列表类型改变（`ul` ↔ `ol`），开启同级新列表
* 普通行和分隔线始终位于顶层，并会重置当前列表上下文
* 列表项文本与段落文本都受 `html` 选项控制

示例：

```tsx
<IntlRc
  lines
  text={`多级嵌套列表：
* 一级无序列表 1
  * 二级无序列表 1.1
    1. 三级有序列表 1.1.1
    2. 三级有序列表 1.1.2
  * 二级无序列表 1.2
* 一级无序列表 2
  1. 二级有序列表 2.1
  2. 二级有序列表 2.2`}
/>
```

## HTML 与安全

`sanitizeHtml` 是一个轻量的字符串清理函数，并非完整的 HTML sanitizer：

* 移除 `script`、`style` 标签及其内容（标签大小写不敏感）
* 移除 `img` 标签上的 `onload`、`onerror` 内联事件属性（属性大小写不敏感）
* 保留其余标记不变（如 `strong`、`em`、`code`、`a` 等）

因此：

* 不要把不可信的用户输入直接放进 `text`；插值内容请由上层（例如 `@kcuf/intl-factory` 在启用 HTML 时自动做字符转义）转义后再传入
* 如果完全不需要解析 HTML，传入 `html={false}`，所有内容都会作为纯文本输出

## 与 `@kcuf/intl-factory` 的关系

通常不需要直接使用本组件。使用 `@kcuf/intl-factory` 时，key 上的 `!html` / `!lines` 指令会决定 `html` 和 `lines` 属性并自动渲染本组件；需要单独控制文本渲染时再直接使用 `@kcuf/intl-rc`。
