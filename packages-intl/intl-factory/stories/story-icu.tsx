import {
  ReactElement
} from 'react';
import styled from 'styled-components';

import {
  H1,
  Alert
} from '@kcuf/demo-rc';

import intlFactory, {
  IntlValues
} from '../src';

const localeEnUs = {
  'icu.basic': 'Hello, {name}!',
  'icu.multi': '{greeting}, {name}! You have {count} new messages.',
  'icu.number': 'Number: {count, number}',
  'icu.percent': 'Progress: {ratio, number, percent}',
  'icu.currency': 'Price: {price, number, ::currency/USD}',
  'icu.currency.cny': 'Price: {price, number, ::currency/CNY}',
  'icu.compact': 'Views: {views, number, ::compact-short}',
  'icu.date': 'Date: {ts, date, medium}',
  'icu.time': 'Time: {ts, time, short}',
  'icu.plural': `{count, plural,
=0 {No items}
one {# item}
other {# items}}`,
  'icu.plural.offset': `{guests, plural, offset:1
=0 {No one is coming}
=1 {{host} is coming alone}
one {{host} and # other guest are coming}
other {{host} and # other guests are coming}}`,
  'icu.select': `{gender, select,
male {He}
female {She}
other {They}} liked {count, plural,
one {# post}
other {# posts}}.`,
  'icu.ordinal': `{rank, selectordinal,
one {#st}
two {#nd}
few {#rd}
other {#th}} place`,
  'icu.nested': `{count, plural,
=0 {No notifications}
one {{name} has # new notification}
other {{name} has # new notifications}}`,
  'icu.escape': '\'{name}\' is a literal, but {name} is replaced.',
  'icu.escape.pound': 'Use \'{\'curly braces\'}\' and a quoted pound \'{\'#\'}\' for literals.'
};

type TMessageId = keyof typeof localeEnUs;

const intl = intlFactory<typeof localeEnUs>({
  'en-US': localeEnUs
}, {
  locale: 'en-US'
});

interface IDemoCase {
  id: TMessageId;
  values?: IntlValues;
}

const CASES_BASIC: IDemoCase[] = [{
  id: 'icu.basic',
  values: {
    name: 'World'
  }
}, {
  id: 'icu.multi',
  values: {
    greeting: 'Hi',
    name: 'Bobi',
    count: 3
  }
}, {
  id: 'icu.number',
  values: {
    count: 1234567.89
  }
}, {
  id: 'icu.percent',
  values: {
    ratio: 0.4267
  }
}, {
  id: 'icu.currency',
  values: {
    price: 1234.5
  }
}, {
  id: 'icu.currency.cny',
  values: {
    price: 1234.5
  }
}, {
  id: 'icu.compact',
  values: {
    views: 12345
  }
}, {
  id: 'icu.date',
  values: {
    ts: Date.UTC(2024, 0, 2, 3, 4, 5)
  }
}, {
  id: 'icu.time',
  values: {
    ts: Date.UTC(2024, 0, 2, 3, 4, 5)
  }
}];

const CASES_ADVANCED: IDemoCase[] = [{
  id: 'icu.plural',
  values: {
    count: 0
  }
}, {
  id: 'icu.plural',
  values: {
    count: 1
  }
}, {
  id: 'icu.plural',
  values: {
    count: 5
  }
}, {
  id: 'icu.plural.offset',
  values: {
    guests: 1,
    host: 'Alice'
  }
}, {
  id: 'icu.plural.offset',
  values: {
    guests: 2,
    host: 'Alice'
  }
}, {
  id: 'icu.plural.offset',
  values: {
    guests: 5,
    host: 'Alice'
  }
}, {
  id: 'icu.select',
  values: {
    gender: 'male',
    count: 1
  }
}, {
  id: 'icu.select',
  values: {
    gender: 'female',
    count: 2
  }
}, {
  id: 'icu.ordinal',
  values: {
    rank: 1
  }
}, {
  id: 'icu.ordinal',
  values: {
    rank: 2
  }
}, {
  id: 'icu.ordinal',
  values: {
    rank: 3
  }
}, {
  id: 'icu.ordinal',
  values: {
    rank: 11
  }
}, {
  id: 'icu.nested',
  values: {
    name: 'Bobi',
    count: 0
  }
}, {
  id: 'icu.nested',
  values: {
    name: 'Bobi',
    count: 1
  }
}, {
  id: 'icu.nested',
  values: {
    name: 'Bobi',
    count: 12
  }
}, {
  id: 'icu.escape',
  values: {
    name: 'Bobi'
  }
}, {
  id: 'icu.escape.pound'
}];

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
const ScSourceGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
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

function formatSource({
  id,
  values
}: IDemoCase): string {
  if (!values) {
    return `intl('${id}')`;
  }
  
  const lines = Object.entries(values).map(([key, value]) => `  ${key}: ${JSON.stringify(value)}`);
  
  return `intl('${id}', {\n${lines.join(',\n')}\n})`;
}

interface IDemoRowProps {
  id: TMessageId;
  source: string;
  children: ReactElement | string;
}

function DemoRow({
  id,
  source,
  children
}: IDemoRowProps): ReactElement {
  const original = intl.getOriginalMessage(id);
  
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

function renderCases(cases: IDemoCase[]): ReactElement[] {
  return cases.map(item => {
    const {
      id,
      values
    } = item;
    
    return <DemoRow key={`${id}-${JSON.stringify(values)}`} id={id} source={formatSource(item)}>
      {values ? intl(id, values) : intl(id)}
    </DemoRow>;
  });
}

export default function DemoIcu(): ReactElement {
  return <>
    <H1>常规用法</H1>
    <DemoHeader />
    {renderCases(CASES_BASIC)}
    <H1>高级用法</H1>
    <DemoHeader />
    {renderCases(CASES_ADVANCED)}
    <Alert>
      注意：本示例 locale 为 en-US（plural / selectordinal 的分组规则由 CLDR 按语言决定）；另外 @kcuf/intl-factory-core 固定 ignoreTag: true，ICU rich text / tag 语法不会被解析，尖括号按字面输出。
    </Alert>
  </>;
}
