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
  
  test('removes dangerous script, style and img event handlers when rendering HTML', () => {
    const {
      container
    } = render(<IntlRc text={'Hello<script>alert(1)</script><style>body{}</style><img src="x" onerror="alert(2)" onload="alert(3)">!'} />);
    const span = container.querySelector('span.kcuf-intl');
    
    expect(span?.querySelector('script')).toBeNull();
    expect(span?.querySelector('style')).toBeNull();
    expect(span?.textContent).toBe('Hello!');
    expect(span?.querySelector('img')?.getAttribute('src')).toBe('x');
    expect(span?.querySelector('img')?.hasAttribute('onerror')).toBe(false);
    expect(span?.querySelector('img')?.hasAttribute('onload')).toBe(false);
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
  
  test('renders nested ordered and unordered lists from indentation', () => {
    const {
      container
    } = render(<IntlRc
      lines
      text={`* Item A
  * Sub A1
  * Sub A2
* Item B
  1. Ordered A
     * Deep A
  2. Ordered B`} />);
    const topItems = container.querySelectorAll('div.kcuf-intl > ul > li');
    const nestedUl = topItems[0]?.querySelector('ul');
    const nestedOl = topItems[1]?.querySelector('ol');
    
    expect(topItems).toHaveLength(2);
    expect(topItems[0]?.textContent).toBe('Item ASub A1Sub A2');
    expect(topItems[1]?.textContent).toBe('Item BOrdered ADeep AOrdered B');
    expect(nestedUl?.children).toHaveLength(2);
    expect(Array.from(nestedUl?.children ?? []).map(v => v.textContent)).toEqual(['Sub A1', 'Sub A2']);
    expect(nestedOl?.children).toHaveLength(2);
    expect(nestedOl?.querySelector('li ul')?.children).toHaveLength(1);
    expect(nestedOl?.querySelector('li ul li')?.textContent).toBe('Deep A');
  });
  
  test('renders HTML inside nested list items', () => {
    const {
      container
    } = render(<IntlRc
      lines
      text={`* <em>Top</em>
  * <strong>Nested</strong>`} />);
    
    expect(container.querySelector('ul li em')?.textContent).toBe('Top');
    expect(container.querySelector('ul ul li strong')?.textContent).toBe('Nested');
  });
  
  test('removes dangerous tags and img event handlers inside lines', () => {
    const {
      container
    } = render(<IntlRc
      lines
      text={`First<script>alert(1)</script>
* <style>body{}</style><img src="x" onerror="alert(2)">Item`} />);
    
    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('style')).toBeNull();
    expect(container.querySelector('p')?.textContent).toBe('First');
    expect(container.querySelector('img')?.hasAttribute('onerror')).toBe(false);
    expect(container.querySelector('ul li')?.textContent).toBe('Item');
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
