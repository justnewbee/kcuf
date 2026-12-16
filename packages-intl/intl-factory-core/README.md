# @kcuf/intl-factory-core

`@formatjs/intl` 的轻量封装，去掉 HTML/JSX 能力，只保留纯文本场景下的 intl 能力。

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
}, 'zh-CN');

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

## 特性

* ⚡ **简化调用**：`intl(key, values?)` 直接对应 `formatMessage({ id: key }, values)`，不用每次手写 `{ id }` 对象
* 🔒 **TS 约束 key**：messagesMap 按 `Record<string, M>` 传入，`M` 的键就是合法 message key，`intl` 的 key 参数被限定为 `keyof M`；写错 key 会在编译期报错，并带有 IDE 自动补全
* 🌐 **locale 归一化**：`locale`、`defaultLocale` 以及 messagesMap 的 key 都会先经过预处理和规范化，`zh_CN`、`zhCN`、`ZH-hant-tw` 等写法都能正确匹配
* 🔁 **消息回退**：查找顺序为 `locale` → `defaultLocale` → `en-US`，当前 locale 缺失的文案会由兜底 locale 补上
* 🧩 **保留 IntlShape 能力**：返回的 `intl` 同时是 `IntlShape`，可直接使用 `formatNumber`、`formatDate`、`locale` 等成员；仅移除了 `formatMessage` 及其别名 `$t`，因为 `intl` 本身就是它们的简化
* 🚫 **无标签解析**：内部固定传入 `ignoreTag: true`，不做 HTML/JSX 富文本解析，message 中的 `<b>{name}</b>` 会原样输出为字面量文本，`{name}` 的取值也会按字面插入而不被当作标签解析
* 🛡️ **可选 HTML 转义**：第三个参数 `shouldEscapeValues` 为 `true` 时，会先对字符串类型的 `values` 属性做 `&`、`<`、`>` 转义再插值（不修改原对象）；默认为 `false`，取值按原样插入

## API

### `intlFactory(messagesMap, locale?, defaultLocale?): IntlT<M>`

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `messagesMap` | `Record<string, M>` | - | 以 locale 为 key、message 映射为 value 的对象 |
| `locale` | `string` | `'en-US'` | 目标 locale |
| `defaultLocale` | `string` | `'en-US'` | 目标 locale 缺少 key 时使用的兜底 locale |

返回值 `intl` 是可调用的 `IntlShape`：

```ts
intl('greeting_{name}', {
  name: 'World'
});
intl('greeting_{name}', {
  name: '<b>World</b>'
}, true); // → 'Hello, &lt;b&gt;World&lt;/b&gt;!'（转义取值）
intl.locale; // 归一化后的 locale
intl.formatNumber(1234.5); // 复用 IntlShape 的格式化能力
```

`intl(key, values?, shouldEscapeValues?)` 的第三个参数 `shouldEscapeValues` 默认为 `false`；由于内部固定 `ignoreTag: true`，message 模板与 `values` 中的标签都不会被解析，需要输出到 HTML 时请按需开启 `shouldEscapeValues` 自行转义取值。

## FAQ

### 为什么强制 `ignoreTag: true`？

`@formatjs/intl` 的 `formatMessage` 默认 `ignoreTag: false`，会把 message 模板中的 `<b>{name}</b>` 当成嵌套标签解析，且必须在 values 中传入相关值，否则报错如「The intl string context variable "em" was not provided to the string」。

且富文本场景下返回 `ReactNode` 数组和 React 元素，而不是纯字符串。

因此，我们固定关闭标签解析，固定 **返回值稳定为 `string`**：`intl(...)` 的类型签名是返回 `string`，在非 React 环境（Node、工具脚本等）也不会因标签解析产生差异或告警。

### 如何支持富文本

用 `@kcuf/intl-factory`。
