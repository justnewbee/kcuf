# @kcuf/intl-factory-core

`@formatjs/intl` 的轻量封装，去掉 HTML/JSX 能力，只保留纯文本场景下的 intl 能力；并在 `@formatjs/intl` 返回的 `IntlShape` 基础上，对齐/替换/补齐了少数成员。

## 特性

* ⚡ **简化调用**：`intl(key, values?)` 直接对应 `formatMessage({ id: key }, values)`，不用每次手写 `{ id }` 对象
* 🔒 **TS 约束 key**：messagesMap 按 `Record<string, M>` 传入，`M` 的键就是合法 message key，`intl` 的 key 参数被限定为 `keyof M`；写错 key 会在编译期报错，并带有 IDE 自动补全
* 🧬 **可继承已有 intl**：通过 `extends` 传入另一个 `IntlFn`，继承其 messages，返回类型自动合并双方 key（`keyof (M & E)`）；未传 `extends` 时返回类型保持 `IntlFn<M>` 不变
* 🌐 **locale 归一化**：`locale`、`defaultLocale` 以及 messagesMap 的 key 都会先经过预处理和规范化，`zh_CN`、`zhCN`、`ZH-hant-tw` 等写法都能正确匹配
* 🔁 **消息回退**：查找顺序为 `locale` → `defaultLocale` → `en-US`，当前 locale 缺失的文案会由兜底 locale 补上
* 🧩 **保留 IntlShape 能力**：返回的 `intl` 同时保留 `formatNumber`、`formatDate`、`locale` 等成员；仅移除了 `formatMessage` 及其别名 `$t`，因为 `intl` 本身就是它们的简化
* 🕒 **新增 `formatDateTime`**：补齐 `IntlShape` 缺少的日期 + 时间组合格式化，内部复用 `formatDate` 与 `formatTime`
* ⏱️ **毫秒版 `formatDuration` / `formatDurationToParts`**：替换掉原生需要 `DurationInput` 或 ISO 字符串的参数，改为直接传入非负毫秒数，默认 `style: 'narrow'`
* 🚫 **无标签解析**：内部固定传入 `ignoreTag: true`，不做 HTML/JSX 富文本解析，message 中的 `<b>{name}</b>` 会原样输出为字面量文本，`{name}` 的取值也会按字面插入而不被当作标签解析
* 🛡️ **可选 HTML 转义**：第三个参数 `shouldEscapeValues` 为 `true` 时，会先对字符串类型的 `values` 属性做 `&`、`<`、`>` 转义再插值（不修改原对象）；默认为 `false`，取值按原样插入

## Why

直接使用 `@formatjs/intl` 的 `formatMessage` 时：

* 每次调用都要构造 `{ id }` 对象，还要自己按 locale 挑选并合并 messages
* `id` 只是普通字符串，写错没有任何提示，只会在运行时静默返回 id 本身，我们利用 TS 泛型提供了编译时检查

封装后，只需要一个 `intl` 方法：

```ts
import intlFactory from '@kcuf/intl-factory-core';

const intl = intlFactory({
  'en-US': {
    'greeting_{name}': 'Hello, {name}!'
  },
  'zh-CN': {
    'greeting_{name}': '你好，{name}!'
  }
}, {
  locale: 'zh-CN'
});

intl('greeting_{name}', {
  name: 'World'
}); // → '你好，World!'
intl('greeing_{name}'); // 💥 编译报错：'greeing_{name}' 不是合法的 key
```

等价的 `@formatjs/intl` 原生调用需要这样写：

```ts
import {
  createIntl,
  createIntlCache
} from '@formatjs/intl';

const intl = createIntl({
  locale: 'zh-CN',
  defaultLocale: 'en-US',
  messages: {
    'greeting_{name}': '你好，{name}!'
  }
}, createIntlCache());

intl.formatMessage({
  id: 'greeting_{name}'
}, {
  name: 'World'
}, {
  ignoreTag: true
}); // → '你好，World!'

intl.formatMessage({
  id: 'greeing_{name}' // 编译期不报错，运行时才返回 'greeing_{name}'
});
```

## API

### `intlFactory(messagesMap, options?): IntlFn<M & E>`

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `messagesMap` | `Record<string, M>` | - | 以 locale 为 key、message 映射为 value 的对象 |
| `options.locale` | `string` | `'en-US'` | 目标 locale |
| `options.defaultLocale` | `string` | `'en-US'` | 目标 locale 缺少 key 时使用的兜底 locale |
| `options.extends` | `IntlFn<E>` | - | 要继承的 intl 实例，继承其 messages；相同 key 以当前 `messagesMap` 为准 |

未传 `extends` 时，泛型 `E` 默认为 `never`，返回值类型为 `IntlFn<M>`；传入 `extends` 时，返回值类型为 `IntlFn<M & E>`，即合法 key 为 `keyof M | keyof E`，可多层继承：

```ts
const base = intlFactory({
  'en-US': {
    greeting: 'Hello, {name}!'
  }
});
const extended = intlFactory({
  'en-US': {
    title: 'Title'
  }
}, {
  extends: base
});

extended('greeting', {
  name: 'World'
}); // → 'Hello, World!'
extended('title'); // → 'Title'
extended('missing'); // 💥 编译报错：既不是 M 也不是 E 的 key
```

返回值 `intl` 是可调用的 `IntlFn<M>`（`IntlShape` 的扩展）：

```ts
intl('greeting_{name}', {
  name: 'World'
});
intl('greeting_{name}', {
  name: '<b>World</b>'
}, true); // → 'Hello, &lt;b&gt;World&lt;/b&gt;!'（转义取值）
intl.getOriginalMessage('greeting_{name}'); // 当前 locale 的原始 message
intl.locale; // 归一化后的 locale
intl.formatNumber(1234.5); // 复用 IntlShape 的格式化能力
intl.formatDateTime(new Date(2026, 11, 16, 10, 30, 5)); // → '2026/12/16 10:30'（zh-CN）
intl.formatDateTime(0); // → ''（falsy 直接返回空字符串）
intl.formatDuration(90061000); // → '1d 1h 1m 1s'，参数为毫秒数
intl.formatDuration(1500, {
  style: 'long'
}); // → '1 second, 500 milliseconds'
intl.formatDurationToParts(1500); // 同上，返回 parts 数组
```

`intl(key, values?, shouldEscapeValues?)` 的第三个参数 `shouldEscapeValues` 默认为 `false`；由于内部固定 `ignoreTag: true`，message 模板与 `values` 中的标签都不会被解析，需要输出到 HTML 时请按需开启 `shouldEscapeValues` 自行转义取值。

`intl.formatDuration(value, options?)` 与 `intl.formatDurationToParts(value, options?)` 的 `value` 为非负毫秒数，`options` 为 `@formatjs/intl` 的 `FormatDurationOptions`（默认 `style: 'narrow'`，可传入 `style` 等覆盖）。

## FAQ

### 与 `@formatjs/intl` 原始返回值的差异

本包返回的 `intl` 是可调用的函数对象，同时拷贝了 `createIntl(...)` 返回的 `IntlShape` 成员。与 `@formatjs/intl` 原始返回值相比，差异与原因如下：

| 成员 | `@formatjs/intl` 原始行为 | 本包行为 | 为什么改 |
| --- | --- | --- | --- |
| 调用入口 | 需要 `intl.formatMessage({ id }, values, opts)` | 直接 `intl(key, values?, shouldEscapeValues?)` | 省略每次构造 `{ id }` 对象，key 受 `keyof M` 约束，写错可在编译期发现 |
| `formatMessage` / `$t` | 支持 HTML/JSX 标签解析，返回 `string \| T \| Array` | 移除，由可调用的 `intl` 取代；内部固定 `ignoreTag: true` | 纯文本场景返回值稳定为 `string`，避免标签解析差异与缺失 variable 报错 |
| `locale` / `defaultLocale` / `messages` | 直接使用传入的配置 | 若指定 `extends`，先继承其 messages；再归一化 locale，并按 `locale → defaultLocale → en-US` 合并 messages 后交给 `createIntl` | 兼容 `zh_CN`、`zhCN`、`ZH-hant-tw` 等写法，调用方无需自己挑选文案与兜底 |
| `formatDateTime(value)` | 不存在（只有分开的 `formatDate` 与 `formatTime`） | 新增；`value` 为 falsy（`0`、`''`、`null`、`undefined` 等）时返回 `''`，否则返回 `${formatDate(value)} ${formatTime(value)}` | 原生没有同时输出日期与时间的方法；falsy 直接返回空串，避免输出 1970 年或当前时间这类意外结果 |
| `formatDuration(value, options?)` | 接收 `DurationInput` 对象（如 `{ hours: 1 }`）或 ISO 8601 字符串 | 改为接收非负毫秒数，内部拆分为 `days`/`hours`/`minutes`/`seconds`/`milliseconds` 后交给 `Intl.DurationFormat`；默认 `style: 'narrow'` | 业务里的耗时/时间差通常就是毫秒数，构造 `DurationInput` 或 ISO 字符串非常不实际；`narrow` 输出更紧凑 |
| `formatDurationToParts(value, options?)` | 接收 `DurationInput` 对象或 ISO 8601 字符串，返回 parts | 改为接收非负毫秒数，返回 parts 数组；默认 `style: 'narrow'` | 与 `formatDuration` 保持参数一致，避免两个方法一个吃毫秒、一个吃对象 |
| `getOriginalMessage(key)` | 不存在 | 新增，返回当前 locale 解析合并后的原始 message（不存在为 `undefined`） | 用于 Debug / 排障 |
| 其他成员（`formatNumber`、`formatDate`、`formatTime`、`formatRelativeTime`、`formatList` 等） | 原样 | 原样透传（逐项拷贝自 `createIntl` 的返回对象） | 保留 `IntlShape` 能力，无需重复实现 |

> `formatDuration` / `formatDurationToParts` 只考虑非负毫秒数，不处理负数。

### 为什么强制 `ignoreTag: true`？

`@formatjs/intl` 的 `formatMessage` 默认 `ignoreTag: false`，会把 message 模板中的 `<b>{name}</b>` 当成嵌套标签解析，且必须在 values 中传入相关值，否则报错如「The intl string context variable "em" was not provided to the string」。

且富文本场景下返回 `ReactNode` 数组和 React 元素，而不是纯字符串。

因此，我们固定关闭标签解析，固定 **返回值稳定为 `string`**：`intl(...)` 的类型签名是返回 `string`，在非 React 环境（Node、工具脚本等）也不会因标签解析产生差异或告警。

### 为什么新增 `formatDateTime`，直接用 `formatDate` 不行吗？

`IntlShape` 只有 `formatDate` 和 `formatTime`，没有一次输出日期 + 时间的成员。`formatDateTime` 内部固定组合两者（沿用 locale 的默认日期、时间格式），并对 falsy 值直接返回 `''`，避免上层每次手写拼接 `formatDate(value)` 与 `formatTime(value)` 的样板逻辑，也避免把 `0` / `null` 格式化成 1970 年。

### 为什么把 `formatDuration` 的参数改成毫秒数？

原生 `formatDuration` 要求传入 `DurationInput` 对象（如 `{ hours: 1, minutes: 30 }`）或 ISO 8601 duration 字符串（如 `'PT1H30M'`），而业务代码（耗时统计、倒计时、时间差）手里通常只有毫秒数，每次转换既啰嗦又容易拆错单位。本包在内部完成毫秒到 `days`/`hours`/`minutes`/`seconds`/`milliseconds` 的拆分，再交给 `Intl.DurationFormat`，因此仍然保留本地化输出与 `options` 能力，同时把 `style` 默认收敛为更紧凑的 `narrow`。`formatDurationToParts` 同步替换，保持两个方法的参数一致。

### 如何支持富文本

用 `@kcuf/intl-factory`。
