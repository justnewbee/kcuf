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
  source: string;
  children: ReactNode;
}

const DEMO_DATE = new Date();
const DEMO_DURATION = 90061000;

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
const ScOutput = styled.div`
  min-width: 0;
  overflow-wrap: break-word;
`;

function DemoRow({
  source,
  children
}: IDemoRowProps): ReactElement {
  return <ScRow>
    <ScSource>{source}</ScSource>
    <ScOutput>{children}</ScOutput>
  </ScRow>;
}

function DemoHeader(): ReactElement {
  return <ScHeader>
    <span>Source</span>
    <span>Output</span>
  </ScHeader>;
}

export default function DemoFormatFn(): ReactElement {
  return <>
    <H1>Date &amp; Duration</H1>
    <DemoHeader />
    <DemoRow source="intl.formatDate(new Date())">
      {intl.formatDate(DEMO_DATE)}
    </DemoRow>
    <DemoRow source="intl.formatTime(new Date())">
      {intl.formatTime(DEMO_DATE)}
    </DemoRow>
    <DemoRow source="intl.formatDateTime(new Date())">
      {intl.formatDateTime(DEMO_DATE)}
    </DemoRow>
    <DemoRow source="intl.formatDuration(90061000)">
      {intl.formatDuration(DEMO_DURATION)}
    </DemoRow>
  </>;
}
