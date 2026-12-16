/**
 * @vitest-environment jsdom
 */
import {
  afterEach,
  describe,
  expect,
  test
} from 'vitest';

import {
  cleanup,
  render
} from '@testing-library/react';

import IntlRc from '../src';

afterEach(cleanup);

describe('Intl', () => {
  test('renders plain text as string', () => {
    const {
      container
    } = render(<IntlRc text="Hello, World!" />);
    
    expect(container.textContent).toBe('Hello, World!');
    expect(container.querySelector('.kcuf-intl')).toBeNull();
  });
  
  test('renders HTML by default when text contains tags', () => {
    const {
      container
    } = render(<IntlRc text="Hello, <em>World</em>!" />);
    const span = container.querySelector('span.kcuf-intl');
    
    expect(span?.innerHTML).toBe('Hello, <em>World</em>!');
    expect(span?.querySelector('em')?.textContent).toBe('World');
  });
  
  test('renders HTML by default when text contains ampersand entities', () => {
    const {
      container
    } = render(<IntlRc text="a &amp; b" />);
    const span = container.querySelector('span.kcuf-intl');
    
    expect(span?.innerHTML).toBe('a &amp; b');
    expect(span?.textContent).toBe('a & b');
  });
  
  test('renders HTML as plain text when html is false', () => {
    const {
      container
    } = render(<IntlRc text="Hello, <em>World</em>!" html={false} />);
    
    expect(container.textContent).toBe('Hello, <em>World</em>!');
    expect(container.querySelector('em')).toBeNull();
    expect(container.querySelector('.kcuf-intl')).toBeNull();
  });
  
  test('renders multiline text into paragraphs, lists and rules', () => {
    const {
      container
    } = render(<IntlRc
      lines
      text={`First line
Second line
---
* Item A
* Item B
1. Item C
2. Item D`} />);
    const root = container.querySelector('div.kcuf-intl');
    const paragraphs = container.querySelectorAll('p');
    const unorderedItems = container.querySelectorAll('ul li');
    const orderedItems = container.querySelectorAll('ol li');
    
    expect(root).not.toBeNull();
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[0]?.textContent).toBe('First line');
    expect(paragraphs[1]?.textContent).toBe('Second line');
    expect(container.querySelectorAll('hr')).toHaveLength(1);
    expect(unorderedItems).toHaveLength(2);
    expect(unorderedItems[0]?.textContent).toBe('Item A');
    expect(unorderedItems[1]?.textContent).toBe('Item B');
    expect(orderedItems).toHaveLength(2);
    expect(orderedItems[0]?.textContent).toBe('Item C');
    expect(orderedItems[1]?.textContent).toBe('Item D');
  });
  
  test('renders HTML inside lines when html is true', () => {
    const {
      container
    } = render(<IntlRc
      lines
      text={`First <strong>bold</strong>
* <em>Unordered</em>
1. <em>Ordered</em>`} />);
    
    expect(container.querySelector('p strong')?.textContent).toBe('bold');
    expect(container.querySelector('ul em')?.textContent).toBe('Unordered');
    expect(container.querySelector('ol em')?.textContent).toBe('Ordered');
  });
  
  test('renders HTML inside lines as plain text when html is false', () => {
    const {
      container
    } = render(<IntlRc
      lines
      html={false}
      text={`First <strong>bold</strong>
* <em>Unordered</em>
1. <em>Ordered</em>`} />);
    
    expect(container.querySelector('strong')).toBeNull();
    expect(container.querySelector('em')).toBeNull();
    expect(container.textContent).toContain('First <strong>bold</strong>');
    expect(container.textContent).toContain('<em>Unordered</em>');
    expect(container.textContent).toContain('<em>Ordered</em>');
  });
  
  test('falls back to HTML rendering for a single line when lines is true', () => {
    const {
      container
    } = render(<IntlRc lines text="Hello, <em>World</em>!" />);
    
    expect(container.querySelector('div.kcuf-intl')).toBeNull();
    expect(container.querySelector('span.kcuf-intl em')?.textContent).toBe('World');
  });
  
  test('renders plain text for a single line when lines is true and html is false', () => {
    const {
      container
    } = render(<IntlRc lines html={false} text="Hello, <em>World</em>!" />);
    
    expect(container.querySelector('.kcuf-intl')).toBeNull();
    expect(container.textContent).toBe('Hello, <em>World</em>!');
  });
  
  test('renders empty text as nothing', () => {
    const {
      container
    } = render(<IntlRc lines text="" />);
    
    expect(container.textContent).toBe('');
    expect(container.firstChild).toBeNull();
  });
});
