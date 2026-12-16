/* eslint-disable @eslint-react/no-array-index-key,@eslint-react/dom-no-dangerously-set-innerhtml */
import {
  ReactElement
} from 'react';

import {
  ETypeLine
} from '../../enum';
import {
  ILinesProps
} from '../../types';
import {
  sanitizeHtml
} from '../../util';

export default function Lines({
  type,
  items,
  html
}: ILinesProps): ReactElement {
  switch (type) {
  case ETypeLine.OL:
  case ETypeLine.UL: {
    const ListTag = type === ETypeLine.OL ? 'ol' : 'ul';
    
    return <ListTag>
      {items.map(({
        text,
        children
      }, i) => <li key={i}>
        {html ? <span dangerouslySetInnerHTML={{
          __html: sanitizeHtml(text)
        }} /> : text}
        {children?.map((child, j) => <Lines key={j} {...{
          ...child,
          html
        }} />)}
      </li>)}
    </ListTag>;
  }
  case ETypeLine.HR:
    return <hr />;
  default:
    return <>
      {items.map(({
        text
      }, i) => html ? <p key={i} dangerouslySetInnerHTML={{
        __html: sanitizeHtml(text)
      }} /> : <p key={i}>{text}</p>)}
    </>;
  }
}
