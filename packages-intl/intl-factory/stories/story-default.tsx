import {
  ReactElement,
  ReactNode
} from 'react';
import styled from 'styled-components';

import {
  H1
} from '@kcuf/demo-rc';

import intl from './_intl';

interface IDemoRowProps {
  id?: Parameters<typeof intl>[0];
  source: string;
  children: ReactNode;
}

const USER_IMAGE = '<img src="https://img.alicdn.com/img/bao/uploaded/i4/i1/420284856/O1CN014LL5uV1lk5tuhG7PS_!!420284856-0-lubanu-s.jpg" onload="alert(1)" />';
const ScHeader = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
  padding: 8px 0;
  color: #666;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
`;
const ScRow = styled.div`
  display: grid;
  align-items: start;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
  padding: 12px 0;
  border-top: 1px solid #eee;
`;
const ScSource = styled.pre`
  margin: 0;
  padding: 8px 12px;
  overflow-wrap: break-word;
  background: #f5f5f5;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1.5;
  white-space: pre-wrap;
`;
const ScSourceGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;
const ScOriginal = styled.pre`
  margin: 0;
  padding: 8px 12px;
  overflow-wrap: break-word;
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 4px;
  color: #666;
  font-size: 12px;
  line-height: 1.5;
  white-space: pre-wrap;
`;
const ScOutput = styled.div`
  min-width: 0;
  overflow-wrap: break-word;
`;

function DemoRow({
  id,
  source,
  children
}: IDemoRowProps): ReactElement {
  const original = id === undefined ? undefined : intl.getOriginalMessage(id);
  
  return <ScRow>
    <ScSourceGroup>
      <ScSource>{source}</ScSource>
      {original !== undefined && <ScOriginal>{original}</ScOriginal>}
    </ScSourceGroup>
    <ScOutput>{children}</ScOutput>
  </ScRow>;
}

function DemoHeader(): ReactElement {
  return <ScHeader>
    <span>Source</span>
    <span>Output</span>
  </ScHeader>;
}

export default function DemoDefault(): ReactElement {
  return <>
    <H1>纯文本</H1>
    <DemoHeader />
    <DemoRow source="intl('demo.op.switch_locale')" id="demo.op.switch_locale">
      {intl('demo.op.switch_locale')}
    </DemoRow>
    <DemoRow source="intl('hello:world')" id="hello:world">
      {intl('hello:world')}
    </DemoRow>
    <DemoRow source="intl('hello:{user}', {\n  user: 'BoshiT'\n})" id="hello:{user}">
      {intl('hello:{user}', {
        user: 'BoshiT'
      })}
    </DemoRow>
    <DemoRow source={`intl('hello:{user}', {\n  user: '${USER_IMAGE}'\n})`} id="hello:{user}">
      {intl('hello:{user}', {
        user: USER_IMAGE
      })}
    </DemoRow>
    <H1>指令 <code>!html</code> 与 <code>!lines</code></H1>
    <DemoHeader />
    <DemoRow source={`intl('hello:{user}!lines', {\n  user: '${USER_IMAGE}'\n})`} id="hello:{user}!lines">
      {intl('hello:{user}!lines', {
        user: USER_IMAGE
      })}
    </DemoRow>
    <DemoRow source={`intl('hello:{user}!html', {\n  user: '${USER_IMAGE}'\n})`} id="hello:{user}!html">
      {intl('hello:{user}!html', {
        user: USER_IMAGE
      })}
    </DemoRow>
    <DemoRow source={`intl('hello:{user}!html!lines', {\n  user: '${USER_IMAGE}'\n})`} id="hello:{user}!html!lines">
      {intl('hello:{user}!html!lines', {
        user: USER_IMAGE
      })}
    </DemoRow>
    <DemoRow source={`intl('hello:{user}!html!lines', {\n  user: '${USER_IMAGE}'\n}, {\n  shouldEscapeValues: true\n})`} id="hello:{user}!html!lines">
      {intl('hello:{user}!html!lines', {
        user: USER_IMAGE
      }, {
        shouldEscapeValues: true
      })}
    </DemoRow>
    <DemoRow source="intl('message!html')" id="message!html">
      {intl('message!html')}
    </DemoRow>
    <DemoRow source="intl('message!html!lines')" id="message!html!lines">
      {intl('message!html!lines')}
    </DemoRow>
    <DemoRow source="intl('nested!lines')" id="nested!lines">
      {intl('nested!lines')}
    </DemoRow>
    <H1>使用指令</H1>
    <DemoHeader />
    <DemoRow source="intl('html:without_html')" id="html:without_html">
      {intl('html:without_html')}
    </DemoRow>
    <DemoRow source={`intl('html:without_html', undefined, { html: true })`} id="html:without_html">
      {intl('html:without_html', undefined, {
        html: true
      })}
    </DemoRow>
    <DemoRow source={`intl('message!html!lines', undefined, { html: false, lines: false })`} id="message!html!lines">
      {intl('message!html!lines', undefined, {
        html: false,
        lines: false
      })}
    </DemoRow>
    <H1>Date</H1>
    <DemoHeader />
    <DemoRow source="intl.formatDate(new Date())">
      {/* eslint-disable-next-line @eslint-react/purity */}
      {intl.formatDate(new Date())}
    </DemoRow>
  </>;
}
