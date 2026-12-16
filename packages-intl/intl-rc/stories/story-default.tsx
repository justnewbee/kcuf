import {
  ReactElement
} from 'react';

import {
  H1,
  P
} from '@kcuf/demo-rc';

import Intl from '../src';

const TEXT_HTML = 'Hello, <em>World</em>! 默认渲染 <strong>HTML</strong>。';
const TEXT_LINES = `第一段的第一行，支持 <strong>HTML</strong>。
第一段的第二行。
---
* 无序列表项 1
* 无序列表项 2
1. 有序列表项 1
2. 有序列表项 2`;
const TEXT_NESTED_LINES = `* 一级无序列表 1
  * 二级无序列表 1.1
    1. 三级有序列表 1.1.1
    2. 三级有序列表 1.1.2
  * 二级无序列表 1.2
* 一级无序列表 2
  1. 二级有序列表 2.1
  2. 二级有序列表 2.2`;

export default function StoryDefault(): ReactElement {
  return <>
    <H1>Plain Text</H1>
    <P>
      <Intl text="Hello, World!" />
    </P>
    <H1>HTML（默认）</H1>
    <P>
      <Intl text={TEXT_HTML} />
    </P>
    <H1>HTML（禁用）</H1>
    <P>
      <Intl text={TEXT_HTML} html={false} />
    </P>
    <H1>Lines（开启 HTML）</H1>
    <Intl lines text={TEXT_LINES} />
    <H1>Lines（禁用 HTML）</H1>
    <Intl lines html={false} text={TEXT_LINES} />
    <H1>Lines（多级嵌套列表）</H1>
    <Intl lines text={TEXT_NESTED_LINES} />
    <H1>Lines 单行回退</H1>
    <P>
      <Intl lines text={TEXT_HTML} />
    </P>
  </>;
}
