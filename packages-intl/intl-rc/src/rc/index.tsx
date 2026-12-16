/* eslint-disable @eslint-react/no-array-index-key,@eslint-react/dom-no-dangerously-set-innerhtml */
import {
  ReactElement
} from 'react';
import styled from 'styled-components';

import {
  IIntlProps
} from '../types';
import {
  CLASS_NAME
} from '../const';
import {
  parseLines,
  sanitizeHtml
} from '../util';

import Lines from './lines';

const ScIntl = styled.div`
  strong {
    font-weight: 600;
  }
  
  em {
    font-style: italic;
  }
  
  code {
    padding: 1px 2px;
    background: hsl(0 0% 50% / 6%);
    border-radius: 0.25em;
    color: hsl(264 89% 64%);
    font-family: Menlo, Consolas, monospace;
    font-size: 0.9em;
  }
  
  kbd {
    display: inline-block;
    padding: 0 4px;
    background: linear-gradient(hsl(0 0% 100% / 50%), hsl(216 17% 94% / 50%));
    border: 1px solid hsl(219 11% 69% / 66%);
    border-bottom-width: 2px;
    border-radius: 0.33em;
    font: 500 0.9em/1.5 system-ui, sans-serif;
    text-align: center;
    letter-spacing: 1px;
  }
  
  hr {
    margin: 0.75em 0;
    height: 1px;
    border: 0;
    border-top: 1px solid hsl(0 0% 50% / 25%);
  }
  
  p,
  ul,
  ol {
    margin-block: 0.5em;
    min-height: 1px; /* 为了空 p 能空行占高 */
    line-height: 1.66;
    
    &:first-child {
      margin-top: 0;
    }
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  ul,
  ol {
    margin: 0.5em 0 0.5em 1em;
    padding: 0;
    
    &:first-child {
      margin-block-start: 0;
    }
    
    &:last-child {
      margin-block-end: 0;
    }
    
    li {
      margin: 0.33em 0 0;
      list-style: inherit;
      
      &:first-child {
        margin-block-start: 0;
      }
    }
  }
  
  ul {
    list-style: disc outside;
    
    ul {
      margin: 0.75em 0 0.75em 1.5em;
      list-style: square outside;
      
      ul {
        list-style: circle outside;
      }
    }
  }
  
  ol {
    list-style: decimal outside;
    
    ol {
      list-style: lower-roman outside;
    }
  }
`;

export default function Intl({
  text,
  html = true,
  lines
}: IIntlProps): ReactElement | string {
  if (lines) {
    const arr = text.split('\n');
    
    if (arr.length > 1) {
      return <ScIntl className={CLASS_NAME}>
        {parseLines(arr).map(({
          type,
          items
        }, i) => <Lines key={i} {...{
          type,
          items,
          html
        }} />)}
      </ScIntl>;
    }
  }
  
  if (html && /[<&]/.test(text)) { // 真的是 html
    return <ScIntl as="span" className={CLASS_NAME} dangerouslySetInnerHTML={{
      __html: sanitizeHtml(text)
    }} />;
  }
  
  return text;
}
