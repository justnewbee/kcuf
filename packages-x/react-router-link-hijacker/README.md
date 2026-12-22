# @kcuf/react-router-link-hijacker

## Why

[react-router](https://reactrouter.com) 提供了多种 [navigate](https://reactrouter.com/start/library/navigating) 的方案：

* `<Link>`
* `<NavLink>`
* `useNavigate`

然都不是很便利。

我们通常会使用封装的可接收 `href` 的 `Button` 或其他类似组件作为有样式的链接载体，或者在某些场景下，不便使用 `react-router`，比如封装可复用组件，需要避免依赖 `react-router`。 这么做的后果就是丢失了路由特性，变成了点击后直接刷新整个页面，造成了不好的用户体验。

如果使用 `react-router` 提供的组件，又需要适配样式，没有合适的方案的时候，在适配按钮的时候会比较麻烦，写过 `Button` 组件的都知道，小小基础组件，门道很多，开发体验会很差。

于是，很多时候就会用 `useNavigate`，多数人的做法直接使用非链接 DOM，这样会造成用户无法预知点击的后果，但若用链接，又需要阻止链接的默认行为，还要考虑不能忽略传入的 `onClick`，且写一处类似的功能加一处，开发体验仍然不好。

`useNavigate` 的另一个问题是不会判断当前路由，同一个链接点击多次，会在浏览器历史中添加多个重复项，导致退到真正的「上一个」路由，也要多次。

为了兼顾开发体验和用户体验，你需要这个组件。

## Install

```bash
pnpm add @kcuf/react-router-link-hijacker
```

需要 `react` >= 19 与 `react-router` >= 7（见 peerDependencies）。

## How to Use

### 引入组件

> 注意：全局只使用一次该组件。

```tsx
import ReactRouterClickHijacker from '@kcuf/react-router-link-hijacker';

// 在应用的 Router 顶层加上，that easy
<ReactRouterClickHijacker />
```

### 改造已有代码

* 把 `<Link>`、`<NavLink>` 换回普通的 `<a href="...">`，或其他能透传 `href` 的组件（如封装的 `Button`）
* 把靠 `useNavigate` 点击跳转的地方，改成真正的链接 `<a href="...">`

改完后，只要渲染了本组件，这些链接就会自动走 `react-router` 软跳转：不用再逐个 `preventDefault`，不会漏掉传入的 `onClick`，也不会重复堆历史。

### 非 `<a>` 标签用 `data-route-path`

载体不是 `<a>`（如 `div`、`button`，或内部不便嵌套 `<a>` 的组件）时，给它加 `data-route-path` 即可当成路由链接：

```tsx
<div data-route-path="/foo/bar">点我跳转</div>
```

> `data-route-path` 仅作用于非 `<a>` 元素；`<a>` 请直接写 `href`，以避开 `<a>` 不可嵌套的问题。

## Props

```ts
interface IReactRouterClickHijackerProps {
  /**
   * 命中则跳过劫持，先于内置判断执行
   */
  ignore?(el: HTMLElement): boolean;
}
```

## 数据属性

| 属性 | 作用于 | 说明 |
| --- | --- | --- |
| `href` | `<a>` | 跳转地址 |
| `data-route-path` | 非 `<a>` | 跳转地址（`<a>` 请改用 `href`） |
| `data-route-replace` | 任意元素 | 用 `replace` 替代 `push`，不新增历史 |
| `data-route-not` | `<a>` | 强制不作为路由，降级为普通链接 |
| `data-click-hijack-ignore` | 任意元素 | 彻底绕过劫持（继承自 `@kcuf/click-hijacker`） |

## FAQ

### ❓ 哪些情况不会被当成路由？

以下链接保持原生行为，不会被劫持：

* 按住 `Cmd` / `Meta` 键点击
* 没有跳转地址：`<a>` 缺 `href`，或非 `<a>` 缺 `data-route-path`
* 外链 / 跨域：以 `//`、`http://`、`https://` 开头，或与当前页面不同源（协议、host 任一不一致）
* `<a>` 带 `target`（不论值）或 `download` 属性
* `<a>` 带 `data-route-not` 属性
* 元素带 `data-click-hijack-ignore`，或命中 `ignore` 属性

### ❓ 同一个链接点很多次会堆历史吗？

不会。当目标与当前 `pathname`、`search`、`hash` 完全相同时会跳过跳转，避免在浏览器历史里塞入重复项。

### ❓ 如何 `replace` 而非 `push`？

给元素加上 `data-route-replace` 属性。

### ❓ `NavLink` 的 `active` 状态怎么搞？

如果你依赖 `NavLink` 的 `.active` 做样式，改用 `matchPath` 自行判断：

```ts
const {
  pathname
} = useLocation();

const active = !!matchPath(SOME_PATH, pathname);
```
